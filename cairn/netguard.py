"""Network guard: inside Cairn, only connections to this computer are possible.

Installed at start in the app and in the speech process. Any attempt to reach another
address, or to resolve an outside name, is refused and counted. The only exception is an
action you trigger yourself (the update check), wrapped in `allow()`.

A window opened with `hosts=` reaches only those names (patterns such as `*.example.com`), and
only the addresses those names resolved to. A redirect to any other host is therefore refused at
the connection, whatever library follows it. `open_url` adds the rest: https only, at most five
redirects, and the credentials are dropped when a redirect leaves the host they were meant for.
"""

import fnmatch
import ipaddress
import socket
import threading
import urllib.error
import urllib.parse
import urllib.request
from contextlib import contextmanager

_local = threading.local()
_state = {"installed": False, "blocked": []}
_lock = threading.Lock()
LOCAL_NAMES = {"localhost", "localhost.localdomain", ""}


class NetworkBlocked(PermissionError):
    pass


def _is_local(host):
    if host is None:
        return True
    if isinstance(host, bytes):
        host = host.decode("ascii", "ignore")
    if host.lower() in LOCAL_NAMES:
        return True
    try:
        return ipaddress.ip_address(host.split("%")[0]).is_loopback
    except ValueError:
        return False


def _scope():
    """False: this thread has no window. None: a window open to anything. A tuple: only these host patterns."""
    scopes = getattr(_local, "scopes", None)
    return scopes[-1] if scopes else False


def _matches(host, patterns):
    if isinstance(host, bytes):
        host = host.decode("ascii", "ignore")
    name = str(host or "").lower().rstrip(".")
    return bool(name) and any(fnmatch.fnmatchcase(name, pattern.lower()) for pattern in patterns)


def _permits(host):
    """May this thread reach this outside host name?"""
    scope = _scope()
    if scope is False:
        return False
    return True if scope is None else _matches(host, scope)


def _permits_address(address):
    """In a window limited to some hosts, only an address one of them resolved to."""
    scope = _scope()
    if scope is False:
        return False
    return True if scope is None else str(address).split("%")[0] in getattr(_local, "known", ())


def _remember(addresses):
    if isinstance(_scope(), tuple):
        known = getattr(_local, "known", None)
        if known is None:
            known = _local.known = set()
        known.update(str(a).split("%")[0] for a in addresses)


def _refuse(target):
    with _lock:
        _state["blocked"].append(str(target)[:120])
    raise NetworkBlocked("Cairn blocks connections to outside addresses: %s" % (target,))


def _check_address(sock, address):
    if sock.family in (socket.AF_INET, socket.AF_INET6) and isinstance(address, tuple) and not _is_local(address[0]):
        if not _permits_address(address[0]):
            _refuse(address[0])


@contextmanager
def allow(reason="", hosts=None):
    """Let the current thread reach the network for one action the user asked for. With `hosts`, only those
    names (and what they resolve to); a window inside another one is limited by the innermost."""
    scopes = getattr(_local, "scopes", None)
    if scopes is None:
        scopes = _local.scopes = []
    scopes.append(None if hosts is None else tuple(hosts))
    try:
        yield
    finally:
        scopes.pop()
        if not scopes:
            _local.known = set()


class _SafeRedirect(urllib.request.HTTPRedirectHandler):
    """Follows a redirect only to https, to a host the window allows, at most five times, and without the
    credentials when the new address is another host."""
    max_redirections = 5

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        target = urllib.parse.urlsplit(newurl)
        if target.scheme != "https":
            raise urllib.error.HTTPError(newurl, code, "redirect to a non-https address refused", headers, fp)
        if not _is_local(target.hostname) and not _permits(target.hostname):
            _refuse(target.hostname)
        new = super().redirect_request(req, fp, code, msg, headers, newurl)
        if new is not None and (target.hostname or "").lower() != (urllib.parse.urlsplit(req.full_url).hostname or "").lower():
            for store in (new.headers, new.unredirected_hdrs):
                for name in [n for n in store if n.lower() in ("authorization", "cookie", "proxy-authorization")]:
                    del store[name]
        return new


@contextmanager
def open_url(request, hosts, timeout=10, reason=""):
    """Open an https address for one action the user asked for, reaching only `hosts`, redirects included."""
    target = urllib.parse.urlsplit(request.full_url)
    if target.scheme != "https" or not _matches(target.hostname, hosts):
        _refuse(request.full_url.split("?")[0])
    with allow(reason, hosts=hosts):
        with urllib.request.build_opener(_SafeRedirect).open(request, timeout=timeout) as response:
            yield response


def install():
    if _state["installed"]:
        return
    _state["installed"] = True
    original_connect, original_connect_ex = socket.socket.connect, socket.socket.connect_ex
    original_sendto, original_getaddrinfo = socket.socket.sendto, socket.getaddrinfo
    original_sendmsg = getattr(socket.socket, "sendmsg", None)  # Windows has no sendmsg
    originals = {name: getattr(socket, name) for name in ("gethostbyname", "gethostbyname_ex", "gethostbyaddr") if hasattr(socket, name)}

    def connect(self, address):
        _check_address(self, address)
        return original_connect(self, address)

    def connect_ex(self, address):
        _check_address(self, address)
        return original_connect_ex(self, address)

    def sendto(self, data, *args):
        if args:
            _check_address(self, args[-1])
        return original_sendto(self, data, *args)

    def getaddrinfo(host, *args, **kwargs):
        if _is_local(host):
            return original_getaddrinfo(host, *args, **kwargs)
        if not _permits(host):
            _refuse(host)
        found = original_getaddrinfo(host, *args, **kwargs)
        _remember(item[4][0] for item in found)
        return found

    def sendmsg(self, buffers, *args):
        if len(args) >= 3 and args[2] is not None:  # sendmsg(buffers, ancdata, flags, address)
            _check_address(self, args[2])
        return original_sendmsg(self, buffers, *args)

    def guarded(original):
        def resolve(host, *args, **kwargs):
            if _is_local(host):
                return original(host, *args, **kwargs)
            if not _permits(host):
                _refuse(host)
            found = original(host, *args, **kwargs)
            _remember([found] if isinstance(found, str) else found[2] if isinstance(found, tuple) and len(found) == 3 else [])
            return found
        return resolve

    socket.socket.connect, socket.socket.connect_ex, socket.socket.sendto = connect, connect_ex, sendto
    if original_sendmsg is not None:
        socket.socket.sendmsg = sendmsg
    socket.getaddrinfo = getaddrinfo
    for name, original in originals.items():  # the older name lookups reach the resolver without going through getaddrinfo
        setattr(socket, name, guarded(original))


def blocked():
    with _lock:
        return list(_state["blocked"])

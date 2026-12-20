"""A window opened for one action reaches only the hosts it names: a redirect cannot take the request anywhere else."""
import socket
import unittest
import urllib.error
import urllib.request


class ScopeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from cairn import netguard

        netguard.install()
        cls.ng = netguard

    def test_no_window_means_closed(self):
        self.assertFalse(self.ng._permits("api.github.com"))
        with self.assertRaises(self.ng.NetworkBlocked):
            socket.getaddrinfo("api.github.com", 443)

    def test_window_limited_to_hosts(self):
        ng = self.ng
        with ng.allow("test", hosts=("api.github.com", "*.s3.*.amazonaws.com")):
            self.assertTrue(ng._permits("api.github.com"))
            self.assertTrue(ng._permits("API.GitHub.com."))
            self.assertTrue(ng._permits("bucket.s3.eu-west-1.amazonaws.com"))
            self.assertFalse(ng._permits("example.com"))
            self.assertFalse(ng._permits("api.github.com.example.org"))
            self.assertFalse(ng._permits("evil-api.github.com"))
            with self.assertRaises(ng.NetworkBlocked):
                socket.getaddrinfo("example.com", 443)
            with self.assertRaises(ng.NetworkBlocked):
                socket.gethostbyname("example.com")
        self.assertFalse(ng._permits("api.github.com"))  # the window closed

    def test_only_addresses_the_allowed_hosts_resolved_to(self):
        ng = self.ng
        with ng.allow("test", hosts=("api.github.com",)):
            with self.assertRaises(ng.NetworkBlocked):  # an address nobody asked a name for
                socket.create_connection(("93.184.216.34", 443), timeout=1)

    def test_window_without_hosts_keeps_the_old_behaviour(self):
        self.assertTrue(self.ng._scope() is False)
        with self.ng.allow("test"):
            self.assertTrue(self.ng._permits("example.com"))

    def test_inner_window_is_the_narrower_one(self):
        ng = self.ng
        with ng.allow("outer"):
            with ng.allow("inner", hosts=("api.github.com",)):
                self.assertFalse(ng._permits("example.com"))
            self.assertTrue(ng._permits("example.com"))

    def test_refusals_are_counted(self):
        before = len(self.ng.blocked())
        with self.ng.allow("test", hosts=("api.github.com",)):
            with self.assertRaises(self.ng.NetworkBlocked):
                socket.getaddrinfo("example.net", 443)
        self.assertEqual(len(self.ng.blocked()), before + 1)


class RedirectTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from cairn import netguard

        netguard.install()
        cls.ng = netguard

    def _follow(self, url):
        handler = self.ng._SafeRedirect()
        request = urllib.request.Request("https://api.github.com/start", headers={"Authorization": "Bearer secret", "Cookie": "a=b", "User-Agent": "Cairn"})
        return handler.redirect_request(request, None, 302, "Found", {}, url)

    def test_same_host_keeps_credentials(self):
        with self.ng.allow("test", hosts=("api.github.com", "objects.example.net")):
            new = self._follow("https://api.github.com/next")
        self.assertTrue({k.lower() for k in new.headers} >= {"authorization", "cookie"})

    def test_other_allowed_host_loses_credentials(self):
        with self.ng.allow("test", hosts=("api.github.com", "objects.example.net")):
            new = self._follow("https://objects.example.net/file")
        names = {k.lower() for k in new.headers} | {k.lower() for k in new.unredirected_hdrs}
        self.assertFalse(names & {"authorization", "cookie", "proxy-authorization"})
        self.assertIn("user-agent", names)

    def test_plain_http_is_refused(self):
        with self.ng.allow("test", hosts=("api.github.com",)):
            with self.assertRaises(urllib.error.HTTPError):
                self._follow("http://api.github.com/next")

    def test_unlisted_host_is_refused(self):
        with self.ng.allow("test", hosts=("api.github.com",)):
            with self.assertRaises(self.ng.NetworkBlocked):
                self._follow("https://evil.example/next")

    def test_limit_of_five_redirects(self):
        self.assertEqual(self.ng._SafeRedirect.max_redirections, 5)

    def test_open_url_refuses_a_first_address_outside_the_list(self):
        ng = self.ng
        for url in ("http://api.github.com/x", "https://example.com/x"):
            with self.assertRaises(ng.NetworkBlocked):
                with ng.open_url(urllib.request.Request(url), ("api.github.com",)):
                    pass


if __name__ == "__main__":
    unittest.main()

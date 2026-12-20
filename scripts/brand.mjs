// Draws docs/brand/features.png and docs/brand/architecture.png with headless Chrome (Node 22 or newer).
// Usage: node scripts/brand.mjs <output folder> [port]   (Chrome must run with --headless=new --remote-debugging-port=<port>)
import { writeFileSync, mkdirSync } from "node:fs";

const [, , outFolder, portArg] = process.argv;
if (!outFolder) { console.error("Usage: node scripts/brand.mjs <folder> [port]"); process.exit(2); }
const port = portArg || "9333";
const BLUE = "#2F5FA8", INK = "#14181F", GREY = "#6B7280", LINE = "#D9DEE7", PALE = "#F4F6FA";
const icon = (d) => `<g fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.7) translate(0,0)">${d}</g>`;
const ICONS = {
  Import: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/>',
  Pocket: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  Lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
  Transcribe: '<path d="M5 10v4M9 6v12M13 9v6M17 4v16M21 10v4"/>',
  People: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 19c.5-3.4 2.7-5 5.5-5s5 1.6 5.5 5M15.5 14.2c2.6-.3 4.4 1 5 4"/>',
  Notes: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M9 12h6M9 15.5h6M9 8.5h3"/>',
  Templates: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',
  Search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  "Ask your notes": '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z"/>',
  "Listen and fix": '<circle cx="12" cy="12" r="8.5"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
  Tags: '<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.5" cy="8.5" r="1.3"/>',
  Actions: '<path d="M10 7h10M10 12h10M10 17h10M3.5 7l1.5 1.5 2.5-3M3.5 12l1.5 1.5 2.5-3M3.5 17l1.5 1.5 2.5-3"/>',
  "Follow-up": '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  Vocabulary: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  Export: '<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"/>',
  "Claude access": '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M9 20h6M12 16v4"/><circle cx="12" cy="10.5" r="2"/>',
};
const ORDER = ["Import", "Pocket", "Lock", "Transcribe", "People", "Notes", "Templates", "Search", "Ask your notes", "Listen and fix", "Tags", "Actions", "Follow-up", "Vocabulary", "Export", "Claude access"];

function features() {
  const cx = 800, cy = 470, rx = 640, ry = 330, n = ORDER.length;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="960" viewBox="0 0 1600 960" font-family="-apple-system,Helvetica Neue,Arial,sans-serif">
<rect width="1600" height="960" fill="#fff"/><rect width="1600" height="8" fill="${BLUE}"/>
<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#E8ECF2" stroke-width="1.5"/>`;
  ORDER.forEach((name, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const c = Math.cos(a), sn = Math.sin(a);
    let anchor = "middle", lx = x, ly = y - 58;
    if (c > 0.35) { anchor = "start"; lx = x + 56; ly = y + 7; }
    else if (c < -0.35) { anchor = "end"; lx = x - 56; ly = y + 7; }
    else if (sn > 0) { ly = y + 66; }
    s += `<g transform="translate(${x - 39},${y - 39})"><rect width="78" height="78" rx="16" fill="${PALE}" stroke="${LINE}"/><g transform="translate(18,18)">${icon(ICONS[name])}</g></g>`;
    s += `<text x="${lx}" y="${ly}" text-anchor="${anchor}" font-size="22" fill="${INK}">${name}</text>`;
  });
  s += `<path d="M800 300C850 300 880 318 880 340V462C880 505 840 535 800 555C760 535 720 505 720 462V340C720 318 750 300 800 300Z" fill="${PALE}" stroke="${BLUE}" stroke-width="5"/>
<rect x="772" y="392" width="56" height="16" rx="8" fill="#A9BDDD"/><rect x="765" y="414" width="70" height="18" rx="9" fill="#6F8FC4"/><rect x="758" y="438" width="84" height="20" rx="10" fill="${BLUE}"/>
<text x="800" y="632" text-anchor="middle" font-size="48" font-weight="700" fill="${INK}">Cairn</text>
<text x="800" y="672" text-anchor="middle" font-size="25" fill="${BLUE}">Sovereign Pocket AI</text>
<text x="800" y="928" text-anchor="middle" font-size="22" fill="${GREY}">Everything on your computer. No cloud, no account, no telemetry.</text></svg>`;
  return s;
}

function box(x, y, w, h, title, lines, o = {}) {
  const fill = o.fill || "#fff", stroke = o.stroke || LINE, dash = o.dash ? ' stroke-dasharray="7 6"' : "";
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="${o.bold ? 2.5 : 1.5}"${dash}/>`;
  s += `<text x="${x + 18}" y="${y + 30}" font-size="19" font-weight="700" fill="${o.titleColor || INK}">${title}</text>`;
  lines.forEach((l, i) => { s += `<text x="${x + 18}" y="${y + 56 + i * 22}" font-size="15.5" fill="${GREY}">${l}</text>`; });
  return s;
}
const arrow = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.color || BLUE}" stroke-width="2.2"${o.dash ? ' stroke-dasharray="7 6"' : ""} marker-end="url(#a${o.red ? "r" : ""})"/>`;
const label = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="14.5" fill="${o.color || GREY}" text-anchor="${o.anchor || "start"}" font-style="italic">${t}</text>`;

function architecture() {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1040" viewBox="0 0 1600 1040" font-family="-apple-system,Helvetica Neue,Arial,sans-serif">
<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="${BLUE}"/></marker>
<marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="#B45309"/></marker></defs>
<rect width="1600" height="1040" fill="#fff"/><rect width="1600" height="8" fill="${BLUE}"/>
<text x="40" y="52" font-size="30" font-weight="700" fill="${INK}">How Cairn is built</text>
<text x="40" y="82" font-size="18" fill="${GREY}">Everything inside the blue frame runs on your computer and answers on 127.0.0.1 only. Dashed orange: the only connections that leave it.</text>`;
  // frame
  s += `<rect x="300" y="110" width="1000" height="890" rx="22" fill="${PALE}" stroke="${BLUE}" stroke-width="3"/><text x="324" y="145" font-size="20" font-weight="700" fill="${BLUE}">Your computer</text>`;
  // left: sources
  s += box(40, 250, 220, 110, "Audio files", ["Dropped on the page or", "added with the button"]);
  s += box(40, 400, 220, 130, "Pocket account", ["Optional, macOS only.", "Read-only key kept in", "the Mac keychain"], { dash: true, stroke: "#B45309", titleColor: "#B45309" });
  s += box(1340, 700, 230, 130, "Claude Desktop", ["Optional, same computer.", "Reads notes through the", "MCP box, never writes"], { stroke: BLUE });
  // inside: row 1 interface + server
  s += box(330, 170, 230, 110, "Page in your browser", ["Vanilla JS, no tracker,", "session key in the URL"], { bold: false });
  s += box(620, 170, 330, 110, "Local server (cairn/server.py)", ["API and web page on 127.0.0.1:8731", "Menu bar and background mode (macOS)"], { bold: true, stroke: BLUE });
  s += box(1010, 170, 260, 110, "Network guard", ["Allows a host only for a", "named reason and checks", "every redirect"], { stroke: BLUE });
  // row 2: importers + queue
  s += box(330, 330, 230, 130, "Import", ["Copy, verify, hash;", "Pocket import (read only,", "duplicates recognised)"]);
  s += box(620, 330, 330, 130, "Job queue and watcher", ["Waits for you, or processes", "automatically; daily privacy check;", "resumes after a restart"], { bold: true, stroke: BLUE });
  s += box(1010, 330, 260, 130, "MCP, read only", ["Optional tag perimeter;", "every read in a journal", "(mcp-audit.jsonl)"]);
  // row 3: engines
  s += box(330, 510, 190, 130, "Speech", ["Whisper or Parakeet,", "run locally"]);
  s += box(540, 510, 190, 130, "Speakers", ["pyannote, optional;", "voiceprints are", "256 numbers"]);
  s += box(750, 510, 250, 130, "Local model server", ["Ollama on 127.0.0.1:11434", "Qwen: title, summary, tags,", "answers. BGE-M3: search"]);
  s += box(1020, 510, 250, 130, "Search and ask", ["Words and meaning, with the", "passage behind every answer;", "the model has no tool"]);
  // row 4: storage + lock
  s += box(330, 700, 940, 100, "The Cairn folder (~/Cairn or your choice)", ["Audio, Texts (one JSON file per note), Index, Exports, settings.json, voices.json, pocket.json, mcp-audit.jsonl"]);
  s += box(330, 830, 940, 140, "Lock (optional)", ["AES-256-GCM seals notes, settings, voiceprints, the index and every recording. The key comes from your password,", "your recovery phrase or Touch ID; the password is never stored.", "Exports you save are plain: Cairn lists them and offers to wipe them."], { bold: true, stroke: BLUE });
  // arrows inside
  s += arrow(260, 305, 330, 365);
  s += arrow(445, 280, 445, 330, { color: GREY });
  s += arrow(560, 395, 620, 395) + arrow(785, 460, 785, 510) + arrow(620, 450, 520, 530);
  s += arrow(1140, 460, 1140, 510, { color: GREY });
  s += arrow(445, 640, 445, 700, { color: GREY }) + arrow(875, 640, 875, 700, { color: GREY }) + arrow(1145, 640, 1145, 700, { color: GREY });
  s += arrow(790, 280, 790, 330, { color: GREY });
  s += arrow(560, 225, 620, 225, { color: GREY }) + arrow(950, 225, 1010, 225, { color: GREY });
  // outside connections (orange dashed)
  s += `<rect x="1340" y="170" width="230" height="110" rx="14" fill="#fff" stroke="#B45309" stroke-width="1.5" stroke-dasharray="7 6"/><text x="1358" y="200" font-size="19" font-weight="700" fill="#B45309">GitHub</text><text x="1358" y="226" font-size="15.5" fill="${GREY}">One request a day to look</text><text x="1358" y="248" font-size="15.5" fill="${GREY}">for a new version. Off in</text><text x="1358" y="270" font-size="15.5" fill="${GREY}">Settings.</text>`;
  s += `<rect x="1340" y="330" width="230" height="150" rx="14" fill="#fff" stroke="#B45309" stroke-width="1.5" stroke-dasharray="7 6"/><text x="1358" y="360" font-size="19" font-weight="700" fill="#B45309">Pocket cloud</text><text x="1358" y="386" font-size="15.5" fill="${GREY}">Only while an import runs:</text><text x="1358" y="408" font-size="15.5" fill="${GREY}">the API with your key, then</text><text x="1358" y="430" font-size="15.5" fill="${GREY}">the audio from a temporary</text><text x="1358" y="452" font-size="15.5" fill="${GREY}">address, without the key.</text>`;
  s += `<rect x="1340" y="520" width="230" height="130" rx="14" fill="#fff" stroke="#B45309" stroke-width="1.5" stroke-dasharray="7 6"/><text x="1358" y="550" font-size="19" font-weight="700" fill="#B45309">Model downloads</text><text x="1358" y="576" font-size="15.5" fill="${GREY}">Install and on request:</text><text x="1358" y="598" font-size="15.5" fill="${GREY}">Ollama, Hugging Face, PyPI,</text><text x="1358" y="620" font-size="15.5" fill="${GREY}">after your confirmation.</text>`;
  s += arrow(1270, 225, 1340, 225, { color: "#B45309", dash: true, red: true });
  s += arrow(1290, 400, 1338, 400, { color: "#B45309", dash: true, red: true });
  s += `<polyline points="1270,250 1290,250 1290,585 1338,585" fill="none" stroke="#B45309" stroke-width="2.2" stroke-dasharray="7 6" marker-end="url(#ar)"/>`;
  s += arrow(260, 450, 330, 440, { color: "#B45309", dash: true, red: true });
  s += `<polyline points="1340,765 1320,765 1320,440 1272,440" fill="none" stroke="${BLUE}" stroke-width="2.2" marker-end="url(#a)"/>`;
  s += `<text x="40" y="1025" font-size="15" fill="${GREY}">No telemetry, no account, no hosted AI service. Details: docs/PRIVACY.md and SECURITY.md.</text></svg>`;
  return s;
}

mkdirSync(outFolder, { recursive: true });
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => socket.addEventListener("open", resolve));
let counter = 0;
const waiting = new Map();
socket.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); } });
const send = (method, params = {}) => new Promise((resolve, reject) => { counter += 1; waiting.set(counter, (r) => (r.error ? reject(new Error(r.error.message)) : resolve(r.result))); socket.send(JSON.stringify({ id: counter, method, params })); });
await send("Page.enable");
for (const [name, svg, w, h] of [["features", features(), 1600, 960], ["architecture", architecture(), 1600, 1040]]) {
  writeFileSync(`${outFolder}/${name}.svg`, svg);
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "data:text/html;charset=utf-8," + encodeURIComponent(`<body style="margin:0">${svg}</body>`) });
  await new Promise((r) => setTimeout(r, 800));
  const image = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outFolder}/${name}.png`, Buffer.from(image.data, "base64"));
  console.log("saved", name);
}
socket.close();

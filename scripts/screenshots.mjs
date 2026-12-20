// Takes the screenshots of docs/ from a running Cairn, with headless Chrome driven over its debugging port (Node 22 or newer).
// Usage: node scripts/screenshots.mjs "<page address with ?k=key>" <output folder> [port]
// Start the page on a demo folder first (scripts/demo_home.py): the shots must never show real notes.
import { writeFileSync, mkdirSync } from "node:fs";

const [, , address, outFolder, portArg] = process.argv;
if (!address || !outFolder) { console.error('Usage: node scripts/screenshots.mjs "<address>" <folder> [port]'); process.exit(2); }
const port = portArg || "9333";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
mkdirSync(outFolder, { recursive: true });

const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => socket.addEventListener("open", resolve));
let counter = 0;
const waiting = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && waiting.has(message.id)) { waiting.get(message.id)(message); waiting.delete(message.id); }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  counter += 1;
  waiting.set(counter, (reply) => (reply.error ? reject(new Error(reply.error.message)) : resolve(reply.result)));
  socket.send(JSON.stringify({ id: counter, method, params }));
});
const run = (expression) => send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1176, height: 1300, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: address });  // the first visit keeps the session key in the page's storage
await sleep(1500);
const home = address.split("?")[0];

const shots = [
  ["settings.png", ["[data-a=settings]"]],
  ["models.png", ["[data-a=settings]", "[data-a=tile][data-v=models]"]],
  ["pocket.png", ["[data-a=settings]", "[data-a=tile][data-v=pocket]"]],
  ["mcp.png", ["[data-a=settings]", "[data-a=tile][data-v=mcpScope]"]],
  ["about.png", ["[data-a=about]"]],
];
for (const [name, clicks] of shots) {
  await send("Page.navigate", { url: home });
  await sleep(1500);
  await run(`(() => { const eye = document.querySelector("[data-a=eye]"); if (eye && eye.getAttribute("aria-pressed") === "true") { eye.click(); } })()`);
  await sleep(500);
  for (const selector of clicks) {
    const found = await run(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) { return false; } el.click(); return true; })()`);
    if (!found.result.value) { console.error("missing:", selector, "for", name); }
    await sleep(900);
  }
  await sleep(600);
  const image = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${outFolder}/${name}`, Buffer.from(image.data, "base64"));
  console.log("saved", name);
}
socket.close();

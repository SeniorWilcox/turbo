// Builds the web folder used by the desktop app (src/).
// It copies index.html and swaps the online hls.js link for a local copy,
// so the app can play streams without loading anything from a CDN.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

mkdirSync("src/vendor", { recursive: true });
cpSync("node_modules/hls.js/dist/hls.min.js", "src/vendor/hls.min.js");

const cdn = /https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/hls\.js\/[\d.]+\/hls\.min\.js/;
const version = JSON.parse(readFileSync("src-tauri/tauri.conf.json", "utf8")).version;
let html = readFileSync("index.html", "utf8");
if (!cdn.test(html)) {
  throw new Error("hls.js script link not found in index.html");
}
html = html.replace(cdn, "vendor/hls.min.js");
if (!/APP_VERSION="[^"]*"/.test(html)) {
  throw new Error("APP_VERSION not found in index.html");
}
html = html.replace(/APP_VERSION="[^"]*"/, `APP_VERSION="${version}"`);
writeFileSync("src/index.html", html);
// Optional launch soundtrack: put splash.ogg in the repository root and it is copied next to index.html.
if (existsSync("splash.ogg")) {
  cpSync("splash.ogg", "src/splash.ogg");
  console.log("splash.ogg copied");
}
// Integrity manifest: SHA-256 of the files the app loads, checked on every launch.
const integrityFiles = ["index.html", "vendor/hls.min.js", "splash.ogg"].filter((f) => existsSync("src/" + f));
const integrity = { algorithm: "sha256", files: {} };
for (const f of integrityFiles) {
  integrity.files[f] = createHash("sha256").update(readFileSync("src/" + f)).digest("base64");
}
writeFileSync("src/integrity.json", JSON.stringify(integrity, null, 2));
console.log("integrity.json written for " + integrityFiles.length + " files");
console.log("src/ is ready");

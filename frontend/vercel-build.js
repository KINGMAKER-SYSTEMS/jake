#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");

const suppliedUrl = process.env.API_BASE_URL?.trim() || process.env.VITE_API_BASE_URL?.trim();
const invalidUrl = "The frontend API base must be an HTTP(S) URL without credentials, a query, or a fragment.";
let buildUrl;
try {
    buildUrl = new URL(suppliedUrl || "http://localhost:5001/api/v1");
} catch {
    throw new Error(invalidUrl);
}
if (!["http:", "https:"].includes(buildUrl.protocol) || buildUrl.username || buildUrl.password || buildUrl.search || buildUrl.hash) {
    throw new Error(invalidUrl);
}
const apiBaseUrl = buildUrl.href.replace(/\/+$/, "");

const output = path.join(__dirname, "..", "dist", "frontend");
fs.mkdirSync(output, { recursive: true });
for (const asset of ["index.html", "css", "js"]) {
    fs.cpSync(path.join(__dirname, asset), path.join(output, asset), { recursive: true });
}
fs.writeFileSync(path.join(output, "config.js"), `window.__API_BASE_URL__ = ${JSON.stringify(apiBaseUrl)};\n`);
console.log("Built the dashboard in dist/frontend.");

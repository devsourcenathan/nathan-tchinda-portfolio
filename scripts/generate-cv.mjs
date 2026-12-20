import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const template = path.join(root, "scripts", "cv-template.html");
const output = path.join(root, "public", "cv-nathan-tchinda.pdf");
const candidates = [
  process.env.CHROME_BIN,
  process.env.EDGE_BIN,
  process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, "Google", "Chrome", "Application", "chrome.exe"),
  process.env["PROGRAMFILES(X86)"] && path.join(process.env["PROGRAMFILES(X86)"], "Microsoft", "Edge", "Application", "msedge.exe"),
  process.env["PROGRAMFILES(X86)"] && path.join(process.env["PROGRAMFILES(X86)"], "Google", "Chrome", "Application", "chrome.exe"),
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Microsoft", "Edge", "Application", "msedge.exe"),
  process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe"),
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser"
].filter(Boolean);

const browser = candidates.find((candidate) => fs.existsSync(candidate));
if (!browser) {
  throw new Error("Chrome or Edge is required. Set CHROME_BIN or EDGE_BIN to its executable path.");
}

const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-cv-"));
try {
  const result = spawnSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--no-pdf-header-footer",
    `--user-data-dir=${profileDir}`,
    `--print-to-pdf=${output}`,
    pathToFileURL(template).href
  ], { encoding: "utf8", timeout: 60000 });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status !== 0 || !fs.existsSync(output) || fs.statSync(output).size < 1000) {
    throw new Error("The CV PDF could not be generated.");
  }
  console.log(`Generated ${path.relative(root, output)} (${fs.statSync(output).size} bytes).`);
} finally {
  fs.rmSync(profileDir, { recursive: true, force: true });
}

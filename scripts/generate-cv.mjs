import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const root = process.cwd();
const base = path.join(root, "scripts", "cv-base.pdf");
const template = path.join(root, "scripts", "cv-appendix.html");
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
  const supplement = path.join(profileDir, "cv-supplement.pdf");
  const result = spawnSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--no-pdf-header-footer",
    `--user-data-dir=${profileDir}`,
    `--print-to-pdf=${supplement}`,
    pathToFileURL(template).href
  ], { encoding: "utf8", timeout: 60000 });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status !== 0 || !fs.existsSync(supplement) || fs.statSync(supplement).size < 1000) {
    throw new Error("The CV supplement could not be generated.");
  }

  const cv = await PDFDocument.load(fs.readFileSync(base));
  const supplementDocument = await PDFDocument.load(fs.readFileSync(supplement));

  // Update the English level in the existing contact panel to match the supplied CV.
  const contactPage = cv.getPage(1);
  const font = await cv.embedFont(StandardFonts.Helvetica);
  const updatedContact = "Français (natif) · Anglais (conversationnel) · Basé au Cameroun, travaille avec des clients partout dans le monde.";
  const fontSize = Math.min(8.6, 464 / font.widthOfTextAtSize(updatedContact, 1));
  contactPage.drawRectangle({ x: 63, y: 143, width: 473, height: 16, color: rgb(0.043, 0.051, 0.063) });
  contactPage.drawText(updatedContact, {
    x: 66,
    y: 148.6,
    size: fontSize,
    font,
    color: rgb(0.69, 0.72, 0.76)
  });

  const addedPages = await cv.copyPages(supplementDocument, supplementDocument.getPageIndices());
  addedPages.forEach((page) => cv.addPage(page));
  fs.writeFileSync(output, await cv.save());
  console.log(`Generated ${path.relative(root, output)} (${fs.statSync(output).size} bytes).`);
} finally {
  fs.rmSync(profileDir, { recursive: true, force: true });
}

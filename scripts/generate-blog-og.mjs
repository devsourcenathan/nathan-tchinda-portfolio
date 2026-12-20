import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const contentRoot = path.join(root, "src", "content", "blog");
const outputRoot = path.join(root, "public", "blog");
const portrait = fs.readFileSync(path.join(root, "public", "profil-1000.webp")).toString("base64");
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
if (!browser) throw new Error("Chrome or Edge is required. Set CHROME_BIN or EDGE_BIN.");

const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
const metadataValue = (source, key) => {
  const match = source.match(new RegExp(`^${key}:\\s*[\"']?(.+?)[\"']?\\s*$`, "m"));
  return match?.[1]?.replace(/[\"']$/, "") ?? "";
};

function renderHtml(article, lang) {
  const english = lang === "en";
  const tags = metadataValue(article, "tags").replace(/^\[/, "").replace(/\]$/, "").split(",").map((tag) => tag.trim()).filter(Boolean);
  const tagLine = tags.slice(0, 3).map(escapeHtml).join(" <span>·</span> ");
  const title = escapeHtml(metadataValue(article, "title"));
  const description = escapeHtml(metadataValue(article, "description"));
  const date = metadataValue(article, "publishedAt");
  const formattedDate = new Intl.DateTimeFormat(english ? "en-US" : "fr-FR", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  }).format(new Date(`${date}T00:00:00Z`));

  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><style>
  *{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#f3f5f6;background:#0b0d10}
  .canvas{position:relative;width:1200px;height:630px;overflow:hidden;padding:52px 64px;background:radial-gradient(ellipse at 88% 48%,rgba(199,243,107,.12),transparent 34%),#0b0d10}
  .canvas:before{position:absolute;inset:0 auto 0 0;width:8px;background:#c7f36b;content:""}
  .top{position:relative;z-index:2;display:flex;align-items:center;gap:13px}
  .mark{display:grid;width:44px;height:44px;place-items:center;border-radius:12px;background:#c7f36b;color:#0b0d10;font-size:27px;font-weight:800}
  .brand{display:flex;flex-direction:column;gap:5px}.brand strong{font-size:17px;letter-spacing:-.3px}.brand span{color:#a5adb5;font:11px "Courier New",monospace;letter-spacing:1.7px;text-transform:uppercase}
  .locale{margin-left:auto;color:#c7f36b;font:12px "Courier New",monospace;letter-spacing:2px}
  .portrait-wrap{position:absolute;top:151px;right:64px;width:300px;height:300px;border:1px solid rgba(199,243,107,.6);border-radius:50%;padding:8px;background:rgba(199,243,107,.05);box-shadow:0 0 70px rgba(199,243,107,.08)}
  .portrait{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 18%}
  .content{position:relative;z-index:2;width:740px;margin-top:52px}
  .tags{display:inline-flex;align-items:center;gap:9px;border:1px solid rgba(199,243,107,.48);border-radius:100px;padding:8px 12px;color:#c7f36b;font:11px "Courier New",monospace;letter-spacing:1px;text-transform:uppercase}
  .tags span{color:#647349}
  h1{max-width:735px;margin:20px 0 0;color:#f2f4f5;font-size:52px;font-weight:800;letter-spacing:-2.6px;line-height:1.04}
  .description{max-width:700px;margin:16px 0 0;color:#aab2ba;font-size:19px;line-height:1.42}
  .bottom{position:absolute;right:64px;bottom:38px;left:64px;z-index:2;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #30363e;padding-top:15px;color:#a0a8b0;font-size:12px}
  .author{color:#c7f36b;font:11px "Courier New",monospace;letter-spacing:.8px;text-transform:uppercase}
</style></head><body><div class="canvas">
  <div class="top"><div class="mark">N</div><div class="brand"><strong>Nathan Tchinda</strong><span>${english ? "Notes & ideas" : "Notes & idées"}</span></div><div class="locale">${english ? "EN" : "FR"}</div></div>
  <div class="portrait-wrap"><img class="portrait" src="data:image/webp;base64,${portrait}" /></div>
  <main class="content"><div class="tags">${tagLine}</div><h1>${title}</h1><p class="description">${description}</p></main>
  <footer class="bottom"><span class="author">Nathan Tchinda · ${formattedDate}</span><span>nathantchinda.sekuu.com</span></footer>
</div></body></html>`;
}

fs.mkdirSync(outputRoot, { recursive: true });
const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "blog-og-"));
try {
  let generated = 0;
  for (const lang of ["fr", "en"]) {
    const sourceDir = path.join(contentRoot, lang);
    for (const file of fs.readdirSync(sourceDir).filter((name) => name.endsWith(".md"))) {
      const source = fs.readFileSync(path.join(sourceDir, file), "utf8");
      const slug = path.basename(file, ".md");
      const htmlPath = path.join(profileDir, `${slug}-${lang}.html`);
      const imagePath = path.join(outputRoot, `${slug}-${lang}.png`);
      fs.writeFileSync(htmlPath, renderHtml(source, lang), "utf8");
      const result = spawnSync(browser, [
        "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
        "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630",
        `--user-data-dir=${path.join(profileDir, `profile-${lang}-${slug}`)}`,
        `--screenshot=${imagePath}`, pathToFileURL(htmlPath).href
      ], { encoding: "utf8", timeout: 60000 });
      if (result.error) throw result.error;
      if (result.status !== 0 || !fs.existsSync(imagePath) || fs.statSync(imagePath).size < 1000) {
        throw new Error(`Could not generate social image for ${lang}/${slug}.`);
      }
      console.log(`Generated ${path.relative(root, imagePath)} (${fs.statSync(imagePath).size} bytes).`);
      generated += 1;
    }
  }
  console.log(`Generated ${generated} article share previews.`);
} finally {
  fs.rmSync(profileDir, { recursive: true, force: true });
}

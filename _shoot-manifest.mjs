import { chromium } from "playwright-core";
import fs from "node:fs";
const OUT = "C:/Users/PC/AppData/Local/Temp/claude/c--Users-PC-Desktop-maitrii2026/32322cb8-8b9c-4c5a-a7af-f5c5c5aef443/scratchpad";
const base = process.env.LOCALAPPDATA + "/ms-playwright";
let exe = null;
for (const d of fs.readdirSync(base)) if (d.startsWith("chromium-")) { const p = `${base}/${d}/chrome-win64/chrome.exe`; if (fs.existsSync(p)) { exe = p; break; } }
const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/product/fleet-logistics", { waitUntil: "domcontentloaded", timeout: 90000 });
await page.waitForSelector(".fl-manifest-lead", { timeout: 30000 });
const el = await page.$(".fl-manifest"); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(1800);
const lead = await page.$(".fl-manifest-lead"); await lead.screenshot({ path: OUT + "/fleet-lead-crop.png" });
await browser.close(); console.log("OK done");

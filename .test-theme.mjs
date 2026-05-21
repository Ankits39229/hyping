import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  channel: "msedge",
});
const page = await browser.newPage();
const logs = [];
page.on("console", (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on("pageerror", (e) => logs.push(`[PAGEERROR] ${e.message}`));
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
const before = await page.getAttribute("html", "data-theme");
const bgBefore = await page.evaluate(() =>
  getComputedStyle(document.body).backgroundColor,
);
console.log("before data-theme:", before, "bg:", bgBefore);

await page.click('button[aria-label="Switch theme"]');
await page.waitForTimeout(400);

// Use Playwright's getByRole to find Midnight option
const items = await page.$$('button[role="menuitemradio"]');
console.log("menu count:", items.length);
for (const it of items) {
  const t = await it.textContent();
  if (t && t.includes("Midnight")) {
    await it.click();
    break;
  }
}
await page.waitForTimeout(500);
const after = await page.getAttribute("html", "data-theme");
const info = await page.evaluate(() => {
  const html = document.documentElement;
  const body = document.body;
  const cs = (el, prop) => getComputedStyle(el).getPropertyValue(prop).trim();
  return {
    bgBody: getComputedStyle(body).backgroundColor,
    bgHtml: getComputedStyle(html).backgroundColor,
    bgVarHtml: cs(html, "--background"),
    surfaceVarHtml: cs(html, "--color-surface"),
    textVarHtml: cs(html, "--color-text"),
    bgVarBody: cs(body, "--background"),
    bodyBgStyle: getComputedStyle(body).background,
    htmlAttr: html.getAttribute("data-theme"),
  };
});
const lsTheme = await page.evaluate(() =>
  localStorage.getItem("hyping-theme"),
);
console.log("after data-theme:", after, "ls:", lsTheme);
console.log("info:", JSON.stringify(info, null, 2));

// Force-set via direct DOM and re-check
await page.evaluate(() => {
  document.documentElement.setAttribute("data-theme", "dark");
});
await page.waitForTimeout(200);
const forced = await page.evaluate(() => {
  const cs = (el, prop) =>
    getComputedStyle(el).getPropertyValue(prop).trim();
  return {
    bg: getComputedStyle(document.body).backgroundColor,
    surface: cs(document.documentElement, "--color-surface"),
    attr: document.documentElement.getAttribute("data-theme"),
  };
});
console.log("force-set:", JSON.stringify(forced));

// Try removing data-theme attribute entirely
await page.evaluate(() => {
  document.documentElement.setAttribute("data-theme", "obsidian");
});
await page.waitForTimeout(200);
const obs = await page.evaluate(() => {
  const cs = (el, prop) =>
    getComputedStyle(el).getPropertyValue(prop).trim();
  return {
    bg: getComputedStyle(document.body).backgroundColor,
    surface: cs(document.documentElement, "--color-surface"),
  };
});
console.log("obsidian:", JSON.stringify(obs));
console.log("=== logs ===");
console.log(logs.join("\n"));
await browser.close();

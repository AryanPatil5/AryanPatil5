// Renders cards.html to ../assets/glass/*.png in light and dark.
// Needs Google Chrome. From this folder: npm install && npm run render
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const out = fileURLToPath(new URL("../assets/glass/", import.meta.url));
const ids = ["banner", "glass-everywhere", "openbezels", "tools", "now", "linkedin", "email", "instagram"];
const browser = await chromium.launch({ channel: "chrome" });
for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 1340, height: 1500 }, colorScheme: theme, deviceScaleFactor: 2 });
  await page.goto(new URL("cards.html", import.meta.url).href);
  await page.waitForTimeout(800);
  const tiers = await page.$$eval(".glass", (els) => els.map((el) => el.dataset.glassTier));
  if (tiers.some((t) => t !== "refract")) throw new Error(`Glass is not refracting: ${tiers}`);
  for (const id of ids)
    await page.locator("#" + id).screenshot({ path: `${out}${id}-${theme}.png`, omitBackground: true, scale: id === "banner" ? "css" : "device" });
}
await browser.close();
console.log(`Wrote ${ids.length * 2} images to assets/glass`);

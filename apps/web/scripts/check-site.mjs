/**
 * Browser checks for the home page. Needs `pnpm build && pnpm start` running.
 * Usage: pnpm --filter @cro/web check:site [output-dir]
 * Uses an installed Chrome; set CHROME_PATH if it is not at /usr/bin/google-chrome.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const url = process.env.SITE_URL ?? "http://localhost:3200/";
const out = process.argv[2] ?? "screenshots";
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome",
});
const failures = [];
const check = (ok, message) => ok || failures.push(message);

async function open(
  name,
  { width = 1440, reducedMotion = "no-preference", javaScriptEnabled = true } = {},
) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion,
    javaScriptEnabled,
  });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && failures.push(`${name}: console ${m.text()}`));
  page.on("pageerror", (e) => failures.push(`${name}: ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  return page;
}

const totalText = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll(".total-figures")]
      .filter((e) => getComputedStyle(e).display !== "none")
      .map((e) => e.querySelector("strong")?.textContent)
      .join(),
  );

for (const width of [1440, 1152, 768, 390, 320]) {
  const name = `w${width}`;
  const page = await open(name, { width });
  await page.screenshot({ path: `${out}/${name}-top.png` });
  const layout = await page.evaluate(() => {
    const notes = [...document.querySelectorAll(".lines .note")].map((n) =>
      n.getBoundingClientRect(),
    );
    const head = document.querySelector(".sheet-head").getBoundingClientRect();
    const bar = document.querySelector(".totalbar").getBoundingClientRect();
    return {
      overflowX: document.documentElement.scrollWidth - innerWidth,
      overlaps: notes.filter((n, i) => i > 0 && n.top < notes[i - 1].bottom - 1).length,
      headCovered: bar.top < head.bottom && bar.bottom > head.top,
    };
  });
  check(layout.overflowX <= 0, `${name}: horizontal overflow ${layout.overflowX}px`);
  check(layout.overlaps === 0, `${name}: ${layout.overlaps} margin notes overlap`);
  check(!layout.headCovered, `${name}: running total covers the invoice heading`);
  await page.evaluate(() =>
    scrollTo({ top: document.querySelector(".lines").offsetTop + 900, behavior: "instant" }),
  );
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${out}/${name}-mid.png` });
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${out}/${name}-end.png` });
  check((await totalText(page)) === "$39,620", `${name}: final total is ${await totalText(page)}`);
  await page.context().close();
}

for (const [name, options] of [
  ["reduced-motion", { reducedMotion: "reduce" }],
  ["no-js", { javaScriptEnabled: false }],
]) {
  const page = await open(name, options);
  check(
    (await totalText(page)) === "$39,620",
    `${name}: bill not shown corrected (${await totalText(page)})`,
  );
  await page.evaluate(() => scrollTo(0, 900));
  await page.screenshot({ path: `${out}/${name}.png` });
  await page.context().close();
}

{
  const page = await open("keyboard");
  for (let i = 0; i < 4; i++) await page.keyboard.press("Tab");
  await page.waitForTimeout(1200);
  const focus = await page.evaluate(() => {
    const d = document.querySelector(".drop").getBoundingClientRect();
    const t = document.querySelector(".totalbar").getBoundingClientRect();
    return { type: document.activeElement.type, obscured: d.bottom > t.top && d.top < t.bottom };
  });
  check(focus.type === "file", `keyboard: fourth Tab reaches ${focus.type}, not the file input`);
  check(!focus.obscured, "keyboard: running total covers the focused upload box");
  await page.screenshot({ path: `${out}/keyboard-upload.png` });
  await page.setInputFiles("input[type=file]", {
    name: "sample.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4"),
  });
  check(
    /nothing was sent/.test(await page.textContent(".drop-status")),
    "upload: status message missing",
  );
  await page.context().close();
}

await browser.close();
console.log(
  failures.length ? `FAILED\n${failures.join("\n")}` : `All checks passed. Screenshots in ${out}/`,
);
process.exit(failures.length ? 1 : 0);

/** Temporary: real-pointer visual verification for Button variant="primary".
 *  Not part of the kit. Deleted after the run. */
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../..", import.meta.url));
const shots = join(root, ".qwen", "tmp", "button-shots");
mkdirSync(shots, { recursive: true });

const port = await new Promise((resolve, reject) => {
  const s = createServer();
  s.once("error", reject);
  s.listen(0, "127.0.0.1", () => {
    const p = s.address().port;
    s.close(() => resolve(p));
  });
});
const base = `http://127.0.0.1:${port}`;

const server = spawn(process.execPath, [
  join(root, "node_modules", "storybook", "bin", "index.cjs"),
  "dev", "--ci", "--no-open", "--disable-telemetry", "--exact-port", "-p", String(port), "-h", "127.0.0.1",
], { cwd: root, stdio: ["ignore", "pipe", "pipe"] });
let log = "";
for (const st of [server.stdout, server.stderr]) st.on("data", (c) => { log = (log + c).slice(-4000); });

/** Short, comparable signature for a gradient data-URI. */
function sig(bg) {
  if (!bg || bg === "none") return "none";
  const vb = [...bg.matchAll(/viewBox='([^']+)'/g)].map((m) => m[1]);
  const mx = [...bg.matchAll(/matrix\(([^)]+)\)/g)].map((m) => m[1].split(" ")[0]);
  const lin = /linear-gradient\([^)]*rgb\(235, 76, 96\)[^)]*\)/.test(bg) ? "+flat235,76,96" : "";
  return `vb[${vb.join("|")}] m[${mx.join("|")}]${lin}`;
}

const MEASURE = () => {
  const b = document.querySelector('[data-testid="ds-button"]');
  const c = getComputedStyle(b);
  const r = b.getBoundingClientRect();
  return {
    w: Math.round(r.width), h: Math.round(r.height),
    bgImage: c.backgroundImage, bgColor: c.backgroundColor,
    radius: c.borderRadius, padding: c.padding,
    fontSize: c.fontSize, fontWeight: c.fontWeight, fontFamily: c.fontFamily.split(",")[0],
    color: c.color, lineHeight: c.lineHeight, letterSpacing: c.letterSpacing,
    outline: `${c.outlineStyle} ${c.outlineWidth} ${c.outlineColor} off=${c.outlineOffset}`,
    boxShadow: c.boxShadow,
    circles: [...b.querySelectorAll("circle")].map((el) =>
      `cx=${el.getAttribute("cx")} cy=${el.getAttribute("cy")} r=${el.getAttribute("r")} fill=${getComputedStyle(el).fill}`),
    svg: b.querySelector("svg") ? (() => { const s = b.querySelector("svg").getBoundingClientRect(); return `${Math.round(s.width)}x${Math.round(s.height)}`; })() : null,
    text: b.textContent.trim(),
    disabled: b.disabled, ariaBusy: b.getAttribute("aria-busy"),
  };
};

let browser;
try {
  let index;
  const until = Date.now() + 120_000;
  while (Date.now() < until) {
    if (server.exitCode !== null) throw new Error(`Storybook failed to start:\n${log}`);
    try {
      const res = await fetch(`${base}/index.json`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) { index = await res.json(); break; }
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  if (!index) throw new Error(`Storybook took too long:\n${log}`);

  const byName = Object.fromEntries(
    Object.values(index.entries)
      .filter((e) => e.type === "story" && e.title === "Components/Button")
      .map((e) => [e.name, e.id]),
  );
  console.log("stories:", Object.keys(byName).join(", "));

  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 400 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

  const goto = async (name) => {
    await page.goto(`${base}/iframe.html?id=${byName[name]}&viewMode=story`, { waitUntil: "networkidle" });
    await page.waitForSelector('[data-testid="ds-button"]');
    await page.evaluate(MEASURE);
  };
  const measure = () => page.evaluate(MEASURE);
  const shot = (n) => page.screenshot({ path: join(shots, `${n}.png`) });
  const show = (label, m) => console.log(
    `${label}\n  box=${m.w}x${m.h} radius=${m.radius} padding=${m.padding}\n` +
    `  font=${m.fontFamily} ${m.fontSize}/${m.fontWeight} lh=${m.lineHeight} ls=${m.letterSpacing} color=${m.color}\n` +
    `  bgImage=${sig(m.bgImage)}\n  bgColor=${m.bgColor}\n  outline=${m.outline}\n  boxShadow=${m.boxShadow}\n` +
    `  text="${m.text}" disabled=${m.disabled} aria-busy=${m.ariaBusy}` +
    (m.circles.length ? `\n  svg=${m.svg} circles=${m.circles.join(" ; ")}` : ""),
  );

  const box = await page.evaluate(() => {
    const r = document.querySelector('[data-testid="ds-button"]').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });

  // ---- size l: Full Width -------------------------------------------------
  await goto("Primary Full Width");
  await page.mouse.move(5, 5);
  const lRest = await measure(); show("L rest", lRest); await shot("l-rest");

  await page.mouse.move(box.x, box.y);
  await page.waitForTimeout(350);
  const lHover = await measure(); show("L hover", lHover); await shot("l-hover");

  await page.mouse.down();
  await page.waitForTimeout(350);
  const lPress = await measure(); show("L pressed", lPress); await shot("l-pressed");
  await page.mouse.up();

  await page.mouse.move(5, 5);
  await page.waitForTimeout(350);
  const lBack = await measure();
  console.log(`L back-to-rest matches rest: ${sig(lBack.bgImage) === sig(lRest.bgImage)}`);

  // ---- size l: focus by real keyboard -------------------------------------
  await page.evaluate(() => document.body.focus());
  await page.keyboard.press("Tab");
  await page.waitForTimeout(250);
  const lFocus = await measure(); show("L focus (Tab)", lFocus); await shot("l-focus");

  // ---- fluid width (V-3) --------------------------------------------------
  for (const w of [420, 700]) {
    await page.setViewportSize({ width: w, height: 400 });
    await page.waitForTimeout(250);
    const m = await measure();
    console.log(`L fluid @viewport ${w}: box=${m.w}x${m.h} bgImage=${sig(m.bgImage)}`);
    await shot(`l-fluid-${w}`);
  }
  await page.setViewportSize({ width: 900, height: 400 });

  // ---- size s: Small ------------------------------------------------------
  await goto("Primary Small");
  await page.mouse.move(5, 5);
  const sRest = await measure(); show("S rest", sRest); await shot("s-rest");
  const sBox = await page.evaluate(() => {
    const r = document.querySelector('[data-testid="ds-button"]').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await page.mouse.move(sBox.x, sBox.y);
  await page.waitForTimeout(350);
  show("S hover", await measure()); await shot("s-hover");
  await page.mouse.down();
  await page.waitForTimeout(350);
  show("S pressed", await measure()); await shot("s-pressed");
  await page.mouse.up();
  await page.mouse.move(5, 5);
  await page.evaluate(() => document.body.focus());
  await page.keyboard.press("Tab");
  await page.waitForTimeout(250);
  show("S focus (Tab)", await measure()); await shot("s-focus");

  // ---- disabled / loading -------------------------------------------------
  await goto("Disabled");
  show("Disabled (l)", await measure()); await shot("disabled");
  await goto("Loading");
  show("Loading (l)", await measure()); await shot("loading-l");
  await goto("Loading Small");
  show("Loading (s)", await measure()); await shot("loading-s");

  // ---- untouched scope (V-9) ---------------------------------------------
  for (const n of ["Secondary", "Outline", "Tertiary", "Primary"]) {
    await goto(n);
    const m = await measure();
    console.log(`${n} (unchanged scope): box=${m.w}x${m.h} bgColor=${m.bgColor} bgImage=${sig(m.bgImage)} color=${m.color} radius=${m.radius}`);
    await shot(`untouched-${n.toLowerCase()}`);
  }

  console.log("\npage errors:", errors.length ? errors : "none");
} catch (error) {
  console.error("FAILED:", error.message);
  console.error(log.slice(-1500));
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.kill();
}

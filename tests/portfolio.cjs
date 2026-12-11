const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const { strict: assert } = require("node:assert");
const fs = require("node:fs/promises");
(async () => {
  const browser = await chromium.launch();
  const report = {
    browser: browser.version(),
    origin: "Local HTTP",
    cases: [],
  };
  for (const [width, height] of [
    [390, 844],
    [1440, 900],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: "reduce",
      hasTouch: width === 390,
    });
    const page = await context.newPage(),
      faults = [];
    page.on("pageerror", (e) => faults.push(e.message));
    const steps = [];
    await page.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:8000/");
    const all = (sel) => page.locator(sel);
    const eq = async (sel, attr, value) =>
      assert.equal(await all(sel).getAttribute(attr), value);
    assert.equal(await all("#hero-title").textContent(), "Welcome.");
    assert(await all(".hero #workspace .app-window").isVisible());
    assert.deepEqual(
      await all("main > section").evaluateAll((sections) =>
        sections.map((section) => section.id || section.className),
      ),
      ["hero", "about", "work", "research"],
    );
    await all('[data-lang="zh"]').click();
    await eq("html", "lang", "zh-CN");
    assert.equal(await all("#research-title").textContent(), "研究记录");
    assert.match(await all("#cursor-atelier .screenshot img").getAttribute("alt"), /光标/);
    await page.reload();
    await eq("html", "lang", "zh-CN");
    await all('[data-lang="en"]').click();
    await eq("html", "lang", "en");
    steps.push("Persisted Chinese / English language switch and metadata");
    await all('.main-nav a[href="#contact"]').click();
    await page.reload();
    assert(await all("#panel-contact").isVisible());
    steps.push("Original Welcome desktop, section order and direct contact route");
    await all('a[href="#workspace"][data-open-workspace="about"]')
      .first()
      .click();
    await eq("#tab-about", "aria-selected", "true");
    await eq(
      ".workspace-tabs",
      "aria-orientation",
      width < 761 ? "horizontal" : "vertical",
    );
    await all("#tab-about").focus();
    await page.keyboard.press(width < 761 ? "ArrowRight" : "ArrowDown");
    await eq("#tab-projects", "aria-selected", "true");
    await page.keyboard.press("End");
    await eq("#tab-contact", "aria-selected", "true");
    await page.keyboard.press("Home");
    await eq("#tab-about", "aria-selected", "true");
    await all('[data-dock="contact"]').click();
    assert(await all("#panel-contact").isVisible());
    steps.push(
      "Workspace anchor, responsive tab orientation, arrows, Home, End and Dock",
    );
    await all("#window-expand").click();
    await eq("#window-expand", "aria-pressed", "true");
    await eq(".workspace", "role", "dialog");
    await eq(".workspace", "aria-modal", "true");
    assert(await all(".site-footer").evaluate((e) => e.inert));
    assert(await all("#research").evaluate((e) => e.inert));
    assert(await all("#window-expand").evaluate((e) => !e.closest("[inert]")));
    await page.keyboard.press("Escape");
    await eq("#window-expand", "aria-pressed", "false");
    await all("#window-minimize").click();
    await eq("#window-minimize", "aria-expanded", "false");
    await all("#window-minimize").click();
    assert(await all("#window-body").isVisible());
    await all("#window-close").click();
    assert(await all("#desktop-empty").isVisible());
    await all("[data-restore]").click();
    assert(await all("#panel-contact").isVisible());
    steps.push(
      "Expand, Escape, minimize, restore, close and reopen previous panel",
    );
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await all(".workspace .copy-email").click();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      "hehehong2006@gmail.com",
    );
    await page.evaluate(() =>
      Object.defineProperty(navigator.clipboard, "writeText", {
        value: () => Promise.reject(Error("test denial")),
      }),
    );
    await all(".workspace .copy-email").click();
    assert.equal(
      await page.evaluate(() => getSelection().toString()),
      "hehehong2006@gmail.com",
    );
    steps.push(
      "Email copy success and manual selection after clipboard denial",
    );
    for (const face of [1, 2, 3, 0]) {
      await all('[data-face="' + face + '"]').click();
      await eq("#life-building", "data-active-face", String(face));
    }
    await all('[data-rotate="1"]').click();
    await eq("#life-building", "data-active-face", "1");
    await page.keyboard.press("ArrowLeft");
    await eq("#life-building", "data-active-face", "0");
    steps.push(
      "Four CSS 3D facades, rotation buttons and arrow keyboard control",
    );
    for (const color of ["rose", "sage", "ice"]) {
      await all('[data-cursor-swatch="' + color + '"]').click();
      await eq(".atelier-canvas", "data-cursor-color", color);
    }
    steps.push("All three cursor preview colors");
    for (const shot of await all(".screenshot").all()) {
      const summary = shot.locator("summary");
      await summary.focus();
      await page.keyboard.press("Enter");
      const image = shot.locator("img");
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img) => img.decode());
      assert(await image.isVisible());
      assert.equal(await shot.locator("a").getAttribute("href"), await image.getAttribute("src"));
      await summary.click();
    }
    assert.equal(await all('#cursor-atelier a[href$="/releases/tag/app-v0.2.0"]').count(), 1);
    assert.equal(await all('#cursor-atelier a[href$="#readme"]').count(), 1);
    if (await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) {
      for (const target of await all("#cursor-atelier .resource-links a, [data-lang]").all()) {
        assert((await target.boundingBox()).height >= 44);
      }
    }
    steps.push("Project screenshots open with the keyboard and both version resources exist");
    assert.equal(await all(".study summary").count(), 2);
    for (const summary of await all(".study summary").all()) {
      await summary.click();
      assert(await summary.evaluate((e) => e.parentElement.open));
      await summary.click();
    }
    steps.push("Research findings and reproduction links expand and collapse");
    const invalid = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="#"]'))
        .map((a) => a.getAttribute("href"))
        .filter((a) => a.length > 1 && !document.getElementById(a.slice(1))),
    );
    assert.deepEqual(invalid, []);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    assert.deepEqual(faults, []);
    steps.push(
      "Internal anchor targets, horizontal overflow and JavaScript errors",
    );
    report.cases.push({ width, height, steps });
    await context.close();
  }
  if (process.env.QA_REPORT)
    await fs.writeFile(
      process.env.QA_REPORT,
      JSON.stringify(report, null, 2) + "\n",
    );
  await browser.close();
  console.log(report);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

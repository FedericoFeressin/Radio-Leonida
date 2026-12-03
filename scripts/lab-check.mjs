import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const BASE = "http://localhost:3000";
const SHOTS = "C:\\Users\\fedef\\AppData\\Local\\Temp\\opencode\\lab-shots";
mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = [];
function check(label, ok, detail = "") {
  results.push({ label, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? ` — ${detail}` : ""}`);
}

async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const response = await fetch(BASE);
      if (response.ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error("El servidor no respondió en 30s");
}

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start"], {
  cwd: process.cwd(),
  stdio: "ignore",
});

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.goto(`${BASE}/lab/editorial`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SHOTS}/editorial-desktop.png`, fullPage: true });

  check("lab: existe .ed-lab", await page.locator(".ed-lab").count() === 1);
  check("lab: sin cabecera de consola", await page.locator(".site-header").count() === 0);
  check("lab: sin barra de consola", await page.locator(".player-bar").count() === 0);
  check("lab: reproductor editorial visible", await page.locator(".ed-player").count() === 1);

  const display = await page.locator(".ed-logo").evaluate((el) => getComputedStyle(el).fontFamily);
  check("lab: display font matches Vice City style", /space grotesk/i.test(display), display);
  const mono = await page.locator(".ed-live__label").evaluate((el) => getComputedStyle(el).fontFamily);
  check("lab: datos en mono", /plex|mono/i.test(mono), mono);
  const night = await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
  check("lab: midnight palette", night === "rgb(8, 9, 20)", night);

  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("lab 1440px: sin desbordamiento horizontal", desktopOverflow <= 2, `overflow=${desktopOverflow}px`);

  const stageBox = await page.locator(".ed-player__screen").boundingBox();
  check(
    "lab: vídeo >= 200x200 en escritorio",
    Boolean(stageBox && stageBox.width >= 200 && stageBox.height >= 200),
    stageBox ? `${Math.round(stageBox.width)}x${Math.round(stageBox.height)}` : "sin caja",
  );

  // Sintonizar la primera emisora y verificar el iframe real.
  await page.locator(".ed-station__play").first().click();
  await page.waitForFunction(
    () => Boolean(document.querySelector(".ed-player__screen iframe")),
    undefined,
    { timeout: 15000 },
  ).catch(() => {});
  const iframe = page.locator(".ed-player__screen iframe").first();
  const iframeCount = await iframe.count();
  const src = iframeCount > 0 ? await iframe.getAttribute("src") : "";
  const frameBox = iframeCount > 0 ? await iframe.boundingBox() : null;
  check("lab: iframe de YouTube presente", iframeCount > 0 && /youtube/.test(src ?? ""), src ?? "sin iframe");
  check(
    "lab: iframe >= 200x200",
    Boolean(frameBox && frameBox.width >= 200 && frameBox.height >= 200),
    frameBox ? `${Math.round(frameBox.width)}x${Math.round(frameBox.height)}` : "sin caja",
  );
  const label = await page.locator(".ed-player__now").textContent();
  check("lab: estado de reproducción visible", Boolean(label && label.trim().length > 0), label ?? "");
  await page.screenshot({ path: `${SHOTS}/editorial-playing.png`, fullPage: true });

  // La home real ya usa la dirección editorial.
  const home = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await home.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await home.screenshot({ path: `${SHOTS}/home-editorial-desktop.png`, fullPage: true });

  check("home: existe .editorial-home", await home.locator(".editorial-home").count() === 1);
  check(
    "home: Bootstrap icon font loaded",
    await home.locator(".ed-home-nav__links .bi").first().evaluate((icon) =>
      getComputedStyle(icon, "::before").fontFamily.includes("bootstrap-icons"),
    ),
  );
  check("home: sin cabecera de consola", await home.locator(".site-header").count() === 0);
  check("home: portada editorial visible", await home.locator(".hero.ed-home-cover").isVisible());
  check("home: 7 filas de emisora", await home.locator(".station-card").count() === 7);
  check("home: ilustración editorial", await home.locator(".ed-home-cover__art svg.sunset-scene").count() === 1);
  check("home: navegación editorial", await home.locator(".ed-home-nav__links a").count() === 4);
  const homeOverflow = await home.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("home 1440px: sin desbordamiento horizontal", homeOverflow <= 2, `overflow=${homeOverflow}px`);

  const homeBarBg = await home.locator(".player-bar").evaluate((el) => getComputedStyle(el).backgroundColor);
  check("home: dark neon player skin", homeBarBg.includes("9, 10, 23"), homeBarBg);

  await home.locator(".ed-station__play").first().click();
  await home.waitForFunction(
    () => Boolean(document.querySelector(".mini-stage iframe")),
    undefined,
    { timeout: 15000 },
  ).catch(() => {});
  const homeStage = home.locator(".mini-stage");
  const homeStageCount = await homeStage.count();
  const homeStageBox = homeStageCount > 0 ? await homeStage.boundingBox() : null;
  check(
    "home: monitor de vídeo >= 200x200",
    Boolean(homeStageBox && homeStageBox.width >= 200 && homeStageBox.height >= 200),
    homeStageBox ? `${Math.round(homeStageBox.width)}x${Math.round(homeStageBox.height)}` : "sin caja",
  );
  const homeStageBg = homeStageCount > 0
    ? await homeStage.evaluate((el) => getComputedStyle(el).backgroundColor)
    : "";
  check("home: monitor with night-console skin", homeStageBg === "rgb(16, 18, 37)", homeStageBg);
  await home.screenshot({ path: `${SHOTS}/home-editorial-playing.png`, fullPage: true });

  // Interior routes: check active navigation contrast and narrow viewports.
  const routePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const route of ["/emisoras", "/biblioteca", "/favoritos", "/emisoras/flash-fm"]) {
    await routePage.setViewportSize({ width: 390, height: 844 });
    await routePage.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    const routeOverflow = await routePage.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    check(`${route} 390px: no horizontal overflow`, routeOverflow <= 2, `overflow=${routeOverflow}px`);
    if (route === "/emisoras") {
      const activeStyles = await routePage.locator(".nav-link.is-active").evaluate((link) => ({
        color: getComputedStyle(link).color,
        background: getComputedStyle(link).backgroundColor,
      }));
      check(
        "navigation: active item readable",
        activeStyles.color !== activeStyles.background,
        `${activeStyles.color} on ${activeStyles.background}`,
      );
    }
    await routePage.setViewportSize({ width: 320, height: 740 });
    const narrowRouteOverflow = await routePage.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    check(`${route} 320px: no horizontal overflow`, narrowRouteOverflow <= 2, `overflow=${narrowRouteOverflow}px`);
  }

  // Móvil
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${BASE}/lab/editorial`, { waitUntil: "networkidle" });
  const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("lab 390px: sin desbordamiento horizontal", mobileOverflow <= 2, `overflow=${mobileOverflow}px`);
  const mobileStage = await mobile.locator(".ed-player__screen").boundingBox();
  check(
    "lab: vídeo >= 200x200 en móvil",
    Boolean(mobileStage && mobileStage.width >= 200 && mobileStage.height >= 200),
    mobileStage ? `${Math.round(mobileStage.width)}x${Math.round(mobileStage.height)}` : "sin caja",
  );
  const playerHeight = await mobile.locator(".ed-player").evaluate((el) => el.getBoundingClientRect().height);
  check("lab 390px: reproductor no tapa toda la pantalla", playerHeight < 844 * 0.6, `alto=${Math.round(playerHeight)}px`);
  await mobile.screenshot({ path: `${SHOTS}/editorial-mobile.png`, fullPage: false });

  await mobile.setViewportSize({ width: 320, height: 740 });
  const narrowOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check("lab 320px: sin desbordamiento horizontal", narrowOverflow <= 2, `overflow=${narrowOverflow}px`);

  const homeMobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await homeMobile.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const homeMobileOverflow = await homeMobile.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  check("home 390px: sin desbordamiento horizontal", homeMobileOverflow <= 2, `overflow=${homeMobileOverflow}px`);
  await homeMobile.screenshot({ path: `${SHOTS}/home-editorial-mobile.png`, fullPage: false });

  await homeMobile.setViewportSize({ width: 320, height: 740 });
  const homeNarrowOverflow = await homeMobile.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  check("home 320px: sin desbordamiento horizontal", homeNarrowOverflow <= 2, `overflow=${homeNarrowOverflow}px`);
  const titleFits = await homeMobile.evaluate(
    () => (document.querySelector(".hero h1")?.scrollWidth ?? 0) <= window.innerWidth - 32,
  );
  check("home 320px: titular entra en pantalla", titleFits);

  const relevantErrors = consoleErrors.filter(
    (error) => !/youtube|ytimg|ERR_BLOCKED|net::|favicon|Permissions policy violation/i.test(error),
  );
  check("consola: sin errores de la app", relevantErrors.length === 0, relevantErrors.join(" | "));
  console.log(`\nCapturas en ${SHOTS}`);
} catch (error) {
  console.error("ERROR:", error);
  results.push({ label: "ejecución", ok: false, detail: String(error) });
} finally {
  await browser?.close();
  server.kill("SIGKILL");
  await sleep(500);
  const failed = results.filter((result) => !result.ok);
  console.log(`\nRESULTADO: ${results.length - failed.length}/${results.length} pruebas OK`);
  if (failed.length > 0) process.exitCode = 1;
}

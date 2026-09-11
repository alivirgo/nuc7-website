import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
await mkdir('artifacts/visual', { recursive: true });
const routes = ['/', '/apps/', '/apps/tracelearn-kids/', '/apps/parent-productivity/', '/guides/', '/guides/parent-guide-to-using-tracing-apps/', '/comparisons/', '/about/', '/contact/', '/privacy-policies/'];
const failures = [];
for (const width of [390, 1440]) {
 await page.setViewportSize({ width, height: 950 });
 for (const route of routes) {
  await page.goto('http://127.0.0.1:4322' + route);
  await page.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y=0;y<document.body.scrollHeight;y+=650) { window.scrollTo(0,y); await new Promise(r=>setTimeout(r,120)); } window.scrollTo(0,0); });
  await page.locator('img:visible').evaluateAll(images => Promise.all(images.map(i => i.decode().catch(() => {}))));
  await page.waitForTimeout(350);
  const issues = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth + 1, broken: [...document.images].filter(i=>i.getClientRects().length && (!i.complete || !i.naturalWidth)).map(i=>i.src) }));
  if (issues.overflow || issues.broken.length) failures.push({width,route,...issues});
  await page.screenshot({path:`artifacts/visual/${width}-${route.replaceAll('/','_') || 'home'}.png`,fullPage:true});
 }
}
await page.goto('http://127.0.0.1:4322/guides/');
await page.getByRole('searchbox').fill('tracing');
if (!await page.locator('[data-library-entry]:visible').count()) failures.push('Search returned no tracing guides');
await page.getByRole('searchbox').fill('zzzz-no-result');
if (await page.locator('[data-library-entry]:visible').count()) failures.push('Empty search state failed');
await page.goto('http://127.0.0.1:4322/');
await page.locator('#learning-goal').selectOption({ index: 5 });
if (await page.locator('.finder-result:visible').count() !== 1) failures.push('App finder must show one result');
await page.setViewportSize({ width:390, height:844 });
await page.locator('.menu-toggle').click();
if (!await page.locator('.nav-links').isVisible()) failures.push('Mobile navigation did not open');
await browser.close();
console.log(JSON.stringify({routes:routes.length,viewports:2,failures},null,2));
if(failures.length) process.exitCode=1;

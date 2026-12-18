// Headless smoke test against `vite preview`: enter the world, walk with W, auto-walk from the
// quest list, open a project card, finish all five, mobile layout, no page errors, and no
// requests to hosts outside the portfolio (local server, font CDN, the site's own beacon).
import { chromium } from 'playwright';

const BASE = process.env.E2E_BASE_URL || 'http://127.0.0.1:4173/';
const ALLOWED = /^(https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/|https:\/\/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard|https:\/\/duduri97\.github\.io\/|https:\/\/[a-z0-9-]+\.duduri97-portfolio\.workers\.dev\/|data:|blob:)/;

const browser = await chromium.launch({
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const fail = (msg) => {
  throw new Error(msg);
};
const errors = [];
const strangers = new Set();
function watch(page) {
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED/.test(m.text())) errors.push(m.text());
  });
  page.on('request', (r) => {
    if (!ALLOWED.test(r.url())) strangers.add(r.url());
  });
}

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  watch(page);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__world, null, { timeout: 60000 });
  await page.waitForSelector('#enter:not([disabled])');
  if (!(await page.isVisible('#intro'))) fail('intro screen is not shown');
  await page.click('#enter');
  if (await page.isVisible('#intro')) fail('intro did not close');
  console.log('PASS enter');

  const start = await page.evaluate(() => window.__world.player());
  await page.keyboard.down('KeyW');
  await page.waitForFunction((z0) => window.__world.player().z < z0 - 1.5, start.z, { timeout: 30000 });
  await page.keyboard.up('KeyW');
  console.log('PASS walk with W');

  // Quest list → auto-walk toward the control centre along the footpath.
  const before = await page.evaluate(() => window.__world.player());
  await page.click('#quest-list button[data-go="twin"]');
  await page.waitForFunction(
    (p) => {
      const q = window.__world.player();
      return Math.hypot(q.x - p.x, q.z - p.z) > 4;
    },
    before,
    { timeout: 30000 },
  );
  console.log('PASS auto-walk from the quest list');

  await page.evaluate(() => window.__world.warp('twin'));
  await page.waitForFunction(() => window.__world.nearby() === 'twin', null, { timeout: 20000 });
  await page.waitForSelector('#card:not([hidden])');
  const card = await page.evaluate(() => ({
    title: document.querySelector('#card h2')?.textContent,
    href: document.querySelector('#card [data-open]')?.getAttribute('href'),
    target: document.querySelector('#card [data-open]')?.getAttribute('target'),
    count: document.getElementById('quest-count')?.textContent,
  }));
  if (card.title !== '3D 디지털 트윈') fail(`card title ${card.title}`);
  if (!card.href?.includes('/realtime-3d-twin/') || card.target !== '_blank') fail(`card link ${card.href} ${card.target}`);
  if (card.count !== '1/5') fail(`quest count ${card.count}`);
  console.log('PASS project card opens next to a landmark');

  for (const key of ['qa', 'api', 'sql', 'map']) {
    await page.evaluate((k) => window.__world.warp(k), key);
    await page.waitForFunction((k) => window.__world.nearby() === k, key, { timeout: 20000 });
  }
  await page.waitForFunction(() => document.getElementById('toast')?.textContent?.includes('모두'), null, { timeout: 10000 });
  console.log('PASS all five landmarks visited');
  await page.close();

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  watch(phone);
  await phone.goto(BASE, { waitUntil: 'load' });
  await phone.waitForFunction(() => window.__world, null, { timeout: 60000 });
  await phone.click('#enter');
  if (!(await phone.isVisible('#joy'))) fail('touch joystick is not shown on a phone');
  const width = await phone.evaluate(() => document.documentElement.scrollWidth);
  if (width > 390) fail(`horizontal overflow ${width}`);
  console.log('PASS mobile joystick and no overflow');
  await phone.close();

  if (errors.length) fail(`page errors: ${errors.slice(0, 3).join(' | ')}`);
  if (strangers.size) fail(`requests outside the portfolio: ${[...strangers].slice(0, 3).join(' | ')}`);
  console.log('PASS no page errors, no outside requests');
  console.log('ALL PASS');
} finally {
  await browser.close();
}

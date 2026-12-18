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
  await page.click('.pick-item[data-char="cat"]');
  await page.click('#enter');
  if (await page.isVisible('#intro')) fail('intro did not close');
  if ((await page.evaluate(() => window.__world.character())) !== 'cat') fail('character choice not applied');
  console.log('PASS pick a character and enter');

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

  // Scooter: hop on with E, ride forward, hop off.
  const wait = (ms) => page.waitForTimeout(ms);
  await page.evaluate(() => window.__world.warpTo(-5, 31));
  await wait(300);
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => window.__world.riding(), null, { timeout: 30000 });
  const r0 = await page.evaluate(() => window.__world.player());
  await page.keyboard.down('KeyW');
  await page.waitForFunction((p) => Math.hypot(window.__world.player().x - p.x, window.__world.player().z - p.z) > 8, r0, { timeout: 30000 });
  await page.keyboard.up('KeyW');
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => !window.__world.riding(), null, { timeout: 30000 });
  console.log('PASS ride the scooter and step off');

  // Talk to a villager.
  await page.evaluate(() => window.__world.warpTo(11, 22));
  await wait(300);
  await page.keyboard.press('KeyE');
  await page.waitForSelector('#talk:not([hidden])', { timeout: 30000 });
  if (!(await page.textContent('#talk-name'))?.includes('또롱')) fail('wrong villager');
  await page.keyboard.press('Escape');
  console.log('PASS talk to a villager');

  // Pick up a coin.
  const c0 = await page.evaluate(() => window.__world.coins());
  await page.evaluate(() => window.__world.warpTo(...window.__world.nextCoin()));
  await page.waitForFunction((n) => window.__world.coins() === n + 1, c0, { timeout: 30000 });
  if (!(await page.textContent('#coin-count'))?.includes(`${c0 + 1}/30`)) fail('coin counter');
  console.log('PASS pick up a coin');

  // Delivery mission: start at the marker, arrive at the lookout.
  await page.evaluate(() => window.__world.warpTo(-43, 36));
  await wait(300);
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => window.__world.mission() === 'delivery', null, { timeout: 30000 });
  await page.waitForSelector('#run:not([hidden])', { timeout: 30000 });
  await page.evaluate(() => window.__world.warp('map'));
  await page.waitForFunction(() => window.__world.mission() === null, null, { timeout: 30000 });
  if (!(await page.textContent('#side-list'))?.includes('★')) fail('mission stars not shown');
  console.log('PASS delivery mission with stars');

  // Big map opens with M and closes with Escape.
  await page.keyboard.press('KeyM');
  await page.waitForSelector('#bigmap:not([hidden])', { timeout: 30000 });
  await page.keyboard.press('Escape');
  await page.waitForSelector('#bigmap', { state: 'hidden', timeout: 30000 });
  console.log('PASS big map');

  // Over the bridge into the hanok village, then lanterns at dusk.
  await page.evaluate(() => window.__world.warpTo(0, 470));
  await page.waitForFunction(() => window.__world.region() === '돌다리', null, { timeout: 30000 });
  await page.evaluate(() => window.__world.warpTo(6, 546));
  await wait(300);
  if ((await page.evaluate(() => window.__world.region())) !== '한옥 마을') fail('village region');
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => window.__world.mission() === 'lanterns', null, { timeout: 30000 });
  await page.waitForFunction(() => window.__world.night() > 0.5, null, { timeout: 90000 });
  console.log('PASS hanok village and nightfall for the lantern mission');
  if (process.env.E2E_SHOTS) {
    await page.evaluate(() => window.__world.warpTo(3, 600));
    await wait(2500);
    await page.screenshot({ path: `${process.env.E2E_SHOTS}/village-night.png` });
  }
  await page.close();

  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  watch(phone);
  await phone.goto(BASE, { waitUntil: 'load' });
  await phone.waitForFunction(() => window.__world, null, { timeout: 60000 });
  await phone.click('#enter');
  if (!(await phone.isVisible('#joy'))) fail('touch joystick is not shown on a phone');
  await phone.evaluate(() => window.__world.warpTo(-5, 31));
  await phone.waitForSelector('#btn-act:not([hidden])', { timeout: 30000 });
  await phone.tap('#btn-act');
  await phone.waitForFunction(() => window.__world.riding(), null, { timeout: 30000 });
  if (process.env.E2E_SHOTS) {
    await phone.waitForTimeout(1500);
    await phone.screenshot({ path: `${process.env.E2E_SHOTS}/phone-ride.png` });
  }
  const width = await phone.evaluate(() => document.documentElement.scrollWidth);
  if (width > 390) fail(`horizontal overflow ${width}`);
  console.log('PASS mobile joystick, ride button and no overflow');
  await phone.close();

  if (errors.length) fail(`page errors: ${errors.slice(0, 3).join(' | ')}`);
  if (strangers.size) fail(`requests outside the portfolio: ${[...strangers].slice(0, 3).join(' | ')}`);
  console.log('PASS no page errors, no outside requests');
  console.log('ALL PASS');
} finally {
  await browser.close();
}

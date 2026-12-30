// Headless smoke test against `vite preview`: enter the world, walk with W, auto-walk from the
// quest list, open a project card, finish all five, mobile layout, no page errors, and no
// requests to hosts outside the portfolio (local server, font CDN, the site's own beacon).
import { chromium } from 'playwright';

// One part of the test, or all of them one after another: node e2e/smoke.mjs [part]. On GitHub the parts run side by side.
const PARTS = ['tour', 'chapters', 'extras-1', 'extras-2', 'extras-3', 'spring', 'acts-1', 'acts-2', 'acts-3', 'ways-1', 'ways-2', 'ways-3', 'pages', 'outage', 'depot', 'race'];
const only = process.argv[2];
if (only && !PARTS.includes(only)) throw new Error(`no part ${only}: ${PARTS.join(', ')}`);
const part = (name) => !only || only === name;

const BASE = process.env.E2E_BASE_URL || 'http://127.0.0.1:4173/';
const ALLOWED = /^(https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/|https:\/\/cdn\.jsdelivr\.net\/gh\/orioncactus\/pretendard|https:\/\/duduri97\.github\.io\/|https:\/\/[a-z0-9-]+\.duduri97-portfolio\.workers\.dev\/|data:|blob:)/;

const browser = await chromium.launch({
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const fail = (msg) => {
  throw new Error(msg);
};
// On GitHub the reason shows on the run's page, not only in the log.
if (process.env.GITHUB_ACTIONS) process.on('uncaughtExceptionMonitor', (e) => console.log(`::error title=browser test::${String(e.stack).replace(/%/g, '%25').replace(/\r?\n/g, '%0A')}`));
// Waits, then until the world has drawn what just changed. On GitHub one frame takes over 0.3 seconds, and E
// pressed before it still belongs to the place just left.
const rest = async (page, ms) => {
  await page.waitForTimeout(ms);
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
};
// Opens one of the folds of the panel (the stories, the projects, the things to play).
const unfold = async (page, id) => {
  if (!(await page.evaluate((k) => document.getElementById(k).open, id))) await page.click(`#${id} > summary`);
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

/** The story journey, chosen on the intro, with everything its tests need. */
async function storyPage(done) {
  const sp = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1280, height: 800 } });
  watch(sp);
  // Chapters played on an earlier visit.
  if (done.length) await sp.addInitScript((d) => localStorage.getItem('duduri97-world-story') || localStorage.setItem('duduri97-world-story', JSON.stringify(d)), done);
  await sp.goto(BASE, { waitUntil: 'domcontentloaded' });
  await sp.waitForFunction(() => window.__world, null, { timeout: 60000 });
  await sp.waitForSelector('#enter:not([disabled])');
  await sp.click('#enter');
  const titles = await sp.locator('#road-list button').allTextContents();
  if (titles.length !== 28 || !titles[2].includes('바벨탑') || !titles[12].includes('지붕을 연 친구들') || !titles[20].includes('고요한 새벽') || !titles[22].includes('물가의 아침') || !titles[27].includes('새 하늘과 새 땅')) fail(`the road is out of order: ${titles.join(' | ')}`);
  if ((await sp.textContent('#road-count')) !== `${done.filter((k) => k !== 'dawn').length}/27`) fail('the stories played before are not counted');
  const sw = (ms) => rest(sp, ms);
  const at = async (x, z) => {
    await sp.evaluate(([a, b]) => window.__world.warpTo(a, b), [x, z]);
    await sw(250);
  };
  const toTarget = async () => {
    const t = await sp.evaluate(() => window.__world.storyTarget());
    if (!t) fail('no story target');
    await at(t[0], t[1]);
  };
  const step = (key, n) => sp.waitForFunction(([k, s]) => window.__world.story()?.key === k && window.__world.story()?.step === s, [key, n], { timeout: 30000 });
  const finished = (key) => sp.waitForFunction((k) => !window.__world.story() && window.__world.storyDone().includes(k), key, { timeout: 30000 });

  // Stand on a chapter's purple marker and press E (again, if a slow frame swallowed the first press).
  const startAt = async (x, z, key) => {
    for (let i = 0; i < 3; i++) {
      await at(x, z);
      await sp.keyboard.press('KeyE');
      try {
        await step(key, 0);
        return;
      } catch {
        const why = await sp.evaluate(() => ({ me: window.__world.player(), prompt: document.getElementById('prompt')?.textContent, story: window.__world.story(), done: window.__world.storyDone() }));
        console.log(`retry ${key}: ${JSON.stringify(why)}`);
      }
    }
    fail(`chapter ${key} did not start`);
  };
  // Every step of these chapters is an E press at the target.
  const actThrough = async (key) => {
    for (let i = 0; i < 20 && (await sp.evaluate(() => !!window.__world.story())); i++) {
      await toTarget();
      await sp.keyboard.press('KeyE');
      await sw(200);
    }
    await finished(key);
  };
  const shot = async (name, ms = 1500) => {
    if (!process.env.E2E_SHOTS) return;
    await sw(ms);
    await sp.screenshot({ path: `${process.env.E2E_SHOTS}/${name}.png` });
  };
  const here = () => sp.evaluate(() => ({ r: window.__world.region(), p: window.__world.player(), sunk: window.__world.sunk() }));
  // E as soon as the button offers it: some steps wait until what just happened has been seen.
  // Three frames first, or a slow screen still shows the button of the place just left.
  const press = async () => {
    await sp.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
    await sp.waitForSelector('#btn-act:not([hidden])', { state: 'attached', timeout: 60000 });
    await sp.keyboard.press('KeyE');
    await sw(250);
  };
  return { sp, sw, at, toTarget, step, finished, startAt, actThrough, shot, here, press };
}
const EIGHT = ['creation', 'noah', 'sea', 'cana', 'bread', 'samaritan', 'sheep', 'home'];

try {
  // The first minute, the cards, a try, the scooter, a mission, the maps.
  if (part('tour')) {
    const page = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1280, height: 800 } });
    watch(page);
    await page.goto(BASE, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__world, null, { timeout: 60000 });
    await page.waitForSelector('#enter:not([disabled])');
    if (!(await page.isVisible('#intro'))) fail('intro screen is not shown');
    // A phone held sideways: the first screen is taller than the display and must scroll to its button.
    await page.setViewportSize({ width: 700, height: 340 });
    await page.locator('#enter').scrollIntoViewIfNeeded();
    const enterBox = await page.locator('#enter').boundingBox();
    if (enterBox.y < 0 || enterBox.y + enterBox.height > 340) fail('the enter button cannot be reached on a short screen');
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.click('.pick-item[data-char="cat"]');
    await page.click('#enter');
    if (await page.isVisible('#intro')) fail('intro did not close');
    if ((await page.evaluate(() => window.__world.character())) !== 'cat') fail('character choice not applied');
    console.log('PASS pick a character and enter');
    const guide = () => page.evaluate(() => (document.getElementById('guide').hidden ? null : document.getElementById('guide-n').textContent));
    await page.waitForFunction(() => document.getElementById('guide-n').textContent === '1/3', null, { timeout: 30000 });

    const start = await page.evaluate(() => window.__world.player());
    await page.keyboard.down('KeyW');
    await page.waitForFunction((z0) => window.__world.player().z < z0 - 1.5, start.z, { timeout: 30000 });
    await page.keyboard.up('KeyW');
    await page.keyboard.down('KeyW');
    await page.waitForFunction(() => document.getElementById('guide-n').textContent === '2/3', null, { timeout: 60000 });
    await page.keyboard.up('KeyW');
    console.log('PASS walk with W, and the first-minute guide moves on');

    // Quest list → auto-walk toward the control centre along the footpath.
    const before = await page.evaluate(() => window.__world.player());
    await unfold(page, 'fold-projects');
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

    // A thirty-second try inside a building: the inspection hall, solved with a real drag.
    await page.evaluate(() => window.__world.warp('qa'));
    await page.waitForFunction(() => window.__world.nearby() === 'qa', null, { timeout: 20000 });
    await page.click('#card [data-try]');
    await page.waitForSelector('#room[open]');
    const stamp = page.locator('#room .room-acts button');
    if (await stamp.isEnabled()) fail('a twisted shape can be stamped');
    const dragCorner = async (from, to) => {
      const b = await page.locator('#room .floor').boundingBox();
      const at = ([x, y]) => [b.x + (x / 640) * b.width, b.y + (y / 360) * b.height];
      await page.mouse.move(...at(from));
      await page.mouse.down();
      await page.mouse.move(...at(to), { steps: 4 });
      await page.mouse.up();
    };
    await dragCorner([470, 270], [470, 50]);
    await stamp.click();
    await dragCorner([230, 300], [560, 240]);
    await stamp.click();
    if (!(await page.getAttribute('#room .room-acts a', 'href'))?.includes('/spatial-data-qa/')) fail('no link to the real project after the try');
    if ((await page.evaluate(() => window.__world.trialsDone().join())) !== 'qa') fail('solved try is not remembered');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => window.__world.trial() === null);
    console.log('PASS thirty-second try: untangle two shapes, stamp, link to the real project');

    for (const key of ['qa', 'api', 'sql', 'map']) {
      await page.evaluate((k) => window.__world.warp(k), key);
      await page.waitForFunction((k) => window.__world.nearby() === k, key, { timeout: 20000 });
    }
    await page.waitForFunction(() => document.getElementById('toast')?.textContent?.includes('모두'), null, { timeout: 10000 });
    console.log('PASS all five landmarks visited');

    // Scooter: hop on with E, ride forward, hop off.
    const wait = (ms) => rest(page, ms);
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
    if ((await guide()) !== '2/3') fail('the guide should wait for the first story');
    // The first story is the one big thing in the panel; started and left again, the guide is over.
    if (!(await page.textContent('#road-next'))?.includes('처음 이레')) fail('the road does not begin with the first seven days');
    await page.evaluate(() => window.__world.warpTo(0, -8));
    await wait(300);
    await page.keyboard.press('KeyE');
    await page.waitForFunction(() => window.__world.story()?.key === 'creation', null, { timeout: 30000 });
    await page.waitForFunction(() => localStorage.getItem('duduri97-world-guide') === '1', null, { timeout: 30000 });
    await page.click('#run-stop');
    await page.waitForFunction(() => !window.__world.story());
    if ((await guide()) !== null) fail('the guide should be over after the story and the scooter');
    console.log('PASS ride the scooter and step off, begin the first story, guide finished');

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
  }

  // The eight chapters of the story journey, in order.
  if (part('chapters')) {
    const { sp, sw, at, toTarget, step, finished, startAt, actThrough } = await storyPage([]);
    // 여는 장. 처음 이레: start by the fountain at night, seven E presses.
    await startAt(0, -8, 'creation');
    for (let d = 0; d < 7; d++) {
      await sp.keyboard.press('KeyE');
      await sw(250);
    }
    await finished('creation');
    if (process.env.E2E_SHOTS) {
      await at(0, -16);
      await sw(2500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-creation.png` });
    }
    // The road goes on to Noah, far away: one button in the panel takes the walker to its marker.
    const next = (key) => sp.waitForFunction((k) => window.__world.next() === k, key, { timeout: 30000 });
    await next('noah');
    await sp.click('#road-next [data-hop]');
    await sp.waitForFunction(() => Math.hypot(window.__world.player().x - 18, window.__world.player().z - 384) < 1, null, { timeout: 30000 });
    console.log('PASS opening chapter: seven days by the fountain, then straight to the next story');

    // 1. 노아: seven pairs follow the walker to the ark, then the rainbow.
    await startAt(18, 384, 'noah');
    for (let i = 0; i < 25 && (await sp.evaluate(() => window.__world.story()?.step === 0)); i++) {
      await toTarget();
      await sw(300);
    }
    await step('noah', 1);
    if (process.env.E2E_SHOTS) {
      await at(-100, 430);
      await sw(1500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-noah-rain.png` });
    }
    await toTarget();
    await sp.keyboard.press('KeyE');
    await finished('noah');
    if (process.env.E2E_SHOTS) {
      await at(-60, 425);
      await sw(3500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-noah-rainbow.png` });
    }
    console.log('PASS chapter 1: seven pairs board the ark, rainbow');

    // 2. 홍해: start, raise the staff, the path appears, walk across.
    await startAt(72, 394, 'sea');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('sea', 1);
    await at(72, 490);
    await sw(2600);
    const mid = await sp.evaluate(() => ({ r: window.__world.region(), p: window.__world.player() }));
    if (mid.r !== '바닷길' || mid.p.y < -0.3) fail(`sea path not walkable ${JSON.stringify(mid)}`);
    if (process.env.E2E_SHOTS) await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-sea.png` });
    await toTarget();
    await finished('sea');
    // Its project comes next; once seen, the road goes on to Ruth. Passed by, it does the same.
    await next('twin');
    if (!(await sp.textContent('#road-next'))?.includes('밸브')) fail('the panel does not say why the project follows');
    await sp.click('#road-next [data-hop]');
    await sp.waitForFunction(() => window.__world.nearby() === 'twin', null, { timeout: 30000 });
    await next('ruth');
    console.log('PASS chapter 2: the sea parts and the walker crosses, the project after it, on to the next story');

    // 3. 가나: water from the pond into six jars, then the steward tastes it.
    await startAt(-52, 645, 'cana');
    await actThrough('cana');
    if (process.env.E2E_SHOTS) {
      await at(-66, 646);
      await sw(1500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-cana.png` });
    }
    console.log('PASS chapter 3: six jars filled, the wedding feast');

    // 2. 오병이어: share at five mats, then gather the baskets with the kid.
    await startAt(-6, 584, 'bread');
    for (let i = 0; i < 5; i++) {
      await toTarget();
      await sp.keyboard.press('KeyE');
      await sw(150);
    }
    await step('bread', 1);
    await toTarget();
    await sp.keyboard.press('KeyE');
    await finished('bread');
    if (process.env.E2E_SHOTS) {
      await at(-4, 572);
      await sw(1500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-bread.png` });
    }
    console.log('PASS chapter 4: five mats shared, twelve baskets');

    // 5. 사마리아인: at dusk, bandage the traveller on the bridge, the donkey carries him to the inn.
    await startAt(-8, 386, 'samaritan');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('samaritan', 1);
    await sp.keyboard.press('KeyE');
    await step('samaritan', 2);
    if (process.env.E2E_SHOTS) {
      await at(0, 470);
      await sw(1800);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-samaritan.png` });
    }
    await toTarget();
    await sp.keyboard.press('KeyE');
    await finished('samaritan');
    console.log('PASS chapter 5: the traveller is taken to the inn');

    // 3. 잃은 양: night falls, find the hidden sheep, carry it to the fold.
    await startAt(-7, 744, 'sheep');
    if (await sp.evaluate(() => window.__world.storyTarget()) === null) {
      /* hidden on purpose: the walker follows the bleating */
    }
    await sp.waitForFunction(() => window.__world.night() > 0.8, null, { timeout: 90000 });
    await at(62, 784);
    await step('sheep', 1);
    if (process.env.E2E_SHOTS) {
      await sw(1500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-sheep.png` });
    }
    await toTarget();
    await finished('sheep');
    console.log('PASS chapter 6: the lost sheep is found at night');

    // 4. 돌아온 아들: the father runs out over the bridge, then the feast in the yard.
    await startAt(-3, 300, 'home');
    await toTarget();
    await step('home', 1);
    await sp.waitForFunction(() => window.__world.story()?.step === 2, null, { timeout: 60000 });
    await toTarget();
    await finished('home');
    if ((await sp.textContent('#road-count')) !== '8/27') fail('journey count');
    if (process.env.E2E_SHOTS) {
      await at(0, 578);
      await sw(2500);
      await sp.screenshot({ path: `${process.env.E2E_SHOTS}/story-feast.png` });
    }
    console.log('PASS chapter 7: the father runs to meet him, feast in the yard');
    await sp.close();
  }

  // Extra stories: open in any order, counted apart from the eight.
  if (part('extras-1')) {
    const { sp, sw, at, toTarget, step, finished, startAt, actThrough, shot, here } = await storyPage(EIGHT);
    // 삭개오: blocked by the crowd, up the tree, down again, coins back to four neighbours.
    await startAt(15, 578, 'zacchaeus');
    await toTarget();
    await step('zacchaeus', 1);
    await shot('extra-crowd');
    await toTarget();
    const low = (await here()).p.y;
    for (let i = 0; i < 6 && (await sp.evaluate(() => window.__world.story()?.step === 1)); i++) {
      await sp.keyboard.press('KeyE');
      await sw(500);
    }
    await step('zacchaeus', 2);
    await sp.waitForFunction((y) => window.__world.player().y > y + 4, low, { timeout: 30000 });
    await shot('extra-tree', 5000);
    await sp.keyboard.press('KeyE');
    await step('zacchaeus', 3);
    if ((await here()).p.y > low + 1) fail('did not come down from the tree');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('zacchaeus', 4);
    await shot('extra-gate');
    await actThrough('zacchaeus');
    await shot('extra-repaid', 800);
    console.log('PASS extra story: up the zelkova tree and coins paid back fourfold');

    // 물 위를 걷다: stopping midway brings the walker ashore; looking away sinks; the light calms the sea.
    await startAt(-116, 668, 'water');
    await sp.waitForFunction(() => window.__world.night() > 0.8, null, { timeout: 90000 });
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('water', 1);
    if ((await here()).r !== '물 위') fail('not out on the water');
    await sp.click('#run-stop');
    await sp.waitForFunction(() => window.__world.region() === '한옥 마을', null, { timeout: 30000 });
    await startAt(-116, 668, 'water');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('water', 1);
    await shot('extra-water', 1200);
    await at(-205, 668);
    await sp.evaluate(() => window.__world.lookAt(-100, 668));
    await sp.waitForFunction(() => window.__world.sunk() > 0.4, null, { timeout: 60000 });
    await shot('extra-sinking', 0);
    await sp.waitForFunction(() => window.__world.sunk() < 0.1 && window.__world.player().x > -175, null, { timeout: 60000 });
    await sp.evaluate(() => window.__world.lookAt(-240, 668));
    const wx = (await here()).p.x;
    await sp.keyboard.down('KeyW');
    await sp.waitForFunction((x) => window.__world.player().x < x - 6, wx, { timeout: 60000 });
    await sp.keyboard.up('KeyW');
    await toTarget();
    await step('water', 2);
    await shot('extra-calm', 2500);
    await toTarget();
    await sp.keyboard.press('KeyE');
    await finished('water');
    if ((await here()).r !== '한옥 마을') fail('not back ashore');
    console.log('PASS extra story: on the water toward the light, caught when sinking, back ashore');

    // 요나: ship, storm, the belly with three lamps, ashore and into the city.
    await startAt(406, -150, 'jonah');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('jonah', 1);
    if ((await here()).r !== '배 위') fail('not on the ship');
    await shot('extra-storm', 6000);
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('jonah', 2);
    if ((await here()).r !== '물고기 뱃속') fail('not inside the fish');
    await shot('extra-belly-dark');
    for (let i = 0; i < 8 && (await sp.evaluate(() => window.__world.story()?.step === 2)); i++) {
      await toTarget();
      await sp.keyboard.press('KeyE');
      await sw(250);
    }
    await step('jonah', 3);
    await at(406, 668);
    await sp.evaluate(() => window.__world.lookAt(440, 668));
    await shot('extra-belly');
    await toTarget();
    await sp.keyboard.press('KeyE');
    await step('jonah', 4);
    if ((await here()).r !== '바닷가') fail('not back on land');
    await toTarget();
    await finished('jonah');
    await shot('extra-city');
    console.log('PASS extra story: the great fish, three lamps and the city');
    await sp.close();
  }

  // Three more, on top of the ones before.
  if (part('extras-2')) {
    const { sp, sw, at, toTarget, step, finished, startAt, shot, press } = await storyPage([...EIGHT, 'zacchaeus', 'water', 'jonah']);
    // 씨 뿌리는 사람: four soils, a wrong pick that costs nothing, the good soil, three sheaves.
    await startAt(-48, 718, 'sower');
    for (const [x, z] of [[-60, 727], [-36, 727], [-60, 744], [-36, 744]]) {
      await at(x, z);
      await press();
    }
    await step('sower', 1);
    await at(-36, 727);
    await press();
    if ((await sp.evaluate(() => window.__world.story()?.step)) !== 1) fail('the rocky ground was taken for the good soil');
    if (!(await sp.textContent('#toast'))?.includes('흙이 얕아요')) fail('nothing said about the rocky ground');
    await at(-60, 744);
    await press();
    await step('sower', 2);
    for (let i = 0; i < 3; i++) {
      await toTarget();
      await press();
    }
    await finished('sower');
    await shot('extra-sower');
    console.log('PASS extra story: only the good soil bears a harvest');

    // 바벨탑: a brick let go too early falls off, six at the right moment, then find who understands.
    await startAt(-128, 412, 'babel');
    await toTarget();
    const crane = (good) =>
      sp.waitForFunction(
        (g) => {
          const w = window.__world;
          if (document.getElementById('btn-act').hidden || (g ? !w.crane().good : Math.abs(w.crane().off) < 3)) return false;
          w.act();
          return true;
        },
        good,
        { polling: 'raf', timeout: 60000 },
      );
    const words = () => sp.evaluate(() => [...document.querySelectorAll('.lm-label.say')].map((e) => e.textContent));
    await crane(false);
    if ((await sp.textContent('#run-p')) !== '벽돌이 초록빛일 때 놓아요 (0/6층)') fail('a missed brick was counted');
    const clear = await words();
    for (let i = 0; i < 6; i++) {
      await crane(true);
      if (i === 3) {
        await sw(1200);
        const now = await words();
        if (!clear[0] || now[0] === clear[0]) fail(`the words did not change: ${clear} / ${now}`);
        await shot('extra-babel', 200);
      }
    }
    await step('babel', 1);
    await at(-150, 422);
    await press();
    if ((await sp.evaluate(() => window.__world.story()?.step)) !== 1) fail('the wrong group ended the story');
    await at(-165, 411);
    await press();
    await finished('babel');
    console.log('PASS extra story: the tower, words falling apart, one neighbour who understands');

    // 요셉의 창고: too little is stored, then three sacks a year, then three handed out, then the brothers.
    await startAt(120, 403, 'joseph');
    const ring = async (n) => {
      await at(115, 394);
      while ((await sp.evaluate(() => window.__world.sacks())) !== n) await press();
      await at(125, 394);
      await press();
    };
    // The years pass in front of the storehouse; the hint asks again when they are over.
    const asks = (text) => sp.waitForFunction((t) => document.getElementById('run-p')?.textContent.startsWith(t), text, { timeout: 60000 });
    await ring(1);
    await asks('🌾 풍년');
    await asks('거둔 10자루');
    if ((await sp.evaluate(() => window.__world.story()?.step)) !== 0) fail('one sack a year was enough');
    await ring(3);
    await step('joseph', 1);
    await asks('거둔 3자루');
    await ring(3);
    await step('joseph', 2);
    for (let i = 0; i < 3; i++) {
      await toTarget();
      await press();
    }
    await finished('joseph');
    await shot('extra-joseph');
    if ((await sp.textContent('#road-count')) !== '14/27') fail('story count');
    console.log('PASS extra story: seven good years kept, seven lean ones shared');
    await sp.close();
  }

  // The rest of the extra stories.
  if (part('extras-3')) {
    const { sp, sw, at, toTarget, step, finished, startAt, shot, press } = await storyPage([...EIGHT, 'zacchaeus', 'water', 'jonah', 'sower', 'babel', 'joseph']);
    // 별을 따라서: three shepherds, three gates, then no map at all: hold W toward the star.
    await startAt(-32, 754, 'star');
    for (let i = 0; i < 6; i++) {
      await toTarget();
      await press();
    }
    await step('star', 2);
    await sp.waitForFunction(() => document.getElementById('map-n').hidden, null, { timeout: 30000 });
    await sp.keyboard.press('KeyM');
    if (await sp.isVisible('#bigmap')) fail('the big map opened while following the star');
    // Standing still shows the light path, but only after 20 seconds. One frame counts for half a second at most, so that
    // is 40 frames, over a minute on a slow machine.
    if (await sp.evaluate(() => window.__world.starlight())) fail('the light path came at once');
    await sp.waitForFunction(() => window.__world.starlight(), null, { timeout: 120000 });
    await shot('extra-star-path');
    // The last stretch on foot: a slow machine draws one or two frames a second and walks as slowly.
    await at(109, 626);
    await sp.evaluate(() => window.__world.lookAt(116, 612));
    await sp.focus('#world');
    await sp.keyboard.down('KeyW');
    await sp.waitForFunction(() => window.__world.story()?.step === 3, null, { timeout: 120000 });
    await sp.keyboard.up('KeyW');
    await toTarget();
    await press();
    await step('star', 4);
    if (await sp.evaluate(() => document.getElementById('map-n').hidden)) fail('the map did not come back');
    await toTarget();
    await press();
    await step('star', 5);
    await shot('extra-caravan', 3000);
    for (let i = 0; i < 3; i++) {
      await toTarget();
      await press();
    }
    await finished('star');
    await shot('extra-star', 4000);
    if ((await sp.textContent('#road-count')) !== '15/27') fail('story count');
    console.log('PASS extra story: following the star without a map, gifts at the stable');

    // 엘리야와 작은 소리: wind, quake and fire pass by, then standing still is all there is to do.
    await startAt(163, -104, 'elijah');
    await toTarget();
    await press();
    await step('elijah', 1);
    await toTarget();
    await step('elijah', 2);
    await toTarget();
    await sp.waitForFunction(() => window.__world.listening()?.phase === 2, null, { timeout: 120000 });
    await shot('extra-elijah-fire', 1500);
    await sp.waitForFunction(() => window.__world.story()?.step === 3, null, { timeout: 120000 });
    await toTarget();
    await press();
    await finished('elijah');
    await shot('extra-elijah');
    if ((await sp.textContent('#road-count')) !== '16/27') fail('story count');
    console.log('PASS extra story: a small voice after wind, quake and fire');

    // 느헤미야의 성벽: E turns the stone of each gap until it fits; a wrong turn costs nothing.
    const fillGap = async () => {
      await toTarget();
      const state = () => sp.evaluate(() => JSON.stringify([window.__world.story(), window.__world.storyTarget()]));
      const before = await state();
      for (let i = 0; i < 6; i++) {
        await press();
        if ((await state()) !== before) return i + 1;
      }
      return fail('the stone never fitted');
    };
    await startAt(-49, -55, 'nehemiah');
    await toTarget();
    await press();
    await step('nehemiah', 1);
    let stoneTurns = (await fillGap()) + (await fillGap());
    await step('nehemiah', 2);
    for (let i = 0; i < 2; i++) {
      await toTarget();
      await press();
    }
    await step('nehemiah', 3);
    await shot('extra-nehemiah-watch');
    stoneTurns += (await fillGap()) + (await fillGap());
    if (stoneTurns < 6) fail(`stones fitted without turning: ${stoneTurns}`);
    await step('nehemiah', 4);
    for (let i = 0; i < 2; i++) {
      await toTarget();
      await press();
    }
    await finished('nehemiah');
    await shot('extra-nehemiah', 4000);
    if ((await sp.textContent('#road-count')) !== '17/27') fail('story count');
    console.log('PASS extra story: a wall rebuilt one gap at a time');

    // 다윗의 수금: three songs by ear, by eye (the strings light up) or with help after two misses.
    await startAt(84, -6, 'david');
    await toTarget();
    await press();
    await step('david', 1);
    await toTarget();
    await press();
    await sp.waitForSelector('#harp:not([hidden])', { timeout: 30000 });
    const nextString = async () => {
      await sp.waitForFunction(() => window.__world.harp() !== null, null, { timeout: 60000 });
      return sp.evaluate(() => window.__world.harp());
    };
    for (let i = 0; i < 2; i++) {
      await sp.keyboard.press(`Digit${(((await nextString()) + 1) % 4) + 1}`);
      await sw(300);
    }
    await nextString();
    await sp.waitForSelector('.harp-strings .help', { timeout: 30000 });
    for (let i = 0; i < 12; i++) {
      await sp.click(`#harp [data-string="${await nextString()}"]`);
      await sw(120);
    }
    await step('david', 2);
    if (await sp.isVisible('#harp')) fail('the harp panel stayed open after the last song');
    await shot('extra-david-bright');
    await press();
    await finished('david');
    await shot('extra-david', 3000);
    if ((await sp.textContent('#road-count')) !== '18/27') fail('story count');
    console.log('PASS extra story: three songs for the king');
    await sp.close();
  }

  // The three spring stories, on top of all the others.
  if (part('spring')) {
    const { sp, at, toTarget, step, finished, startAt, shot, press } = await storyPage([
      ...EIGHT, 'zacchaeus', 'water', 'jonah', 'sower', 'babel', 'joseph', 'star', 'elijah', 'nehemiah', 'david',
    ]);
    const meterOk = (want) => sp.waitForFunction((w) => window.__world.meter()?.ok === w, want, { timeout: 60000 });
    /** Puts the walker at a place worked out anew in every frame, until the step is over. */
    const stay = (n, side) =>
      sp.evaluate(
        ([wanted, dx]) =>
          new Promise((done) => {
            const go = () => {
              const w = window.__world;
              if (w.story()?.step !== wanted) return done();
              const t = w.storyTarget();
              if (t) w.warpTo(t[0] + dx, t[1]);
              requestAnimationFrame(go);
            };
            go();
          }),
        [n, side],
      );

    // 고요한 새벽: the night passes by itself, the stone rolls, and the garden is in flower. It is not one of the 24.
    const lit = await sp.evaluate(() => window.__world.roadLit());
    await startAt(12, 643, 'dawn');
    await toTarget();
    await press();
    await step('dawn', 1);
    await sp.waitForFunction(() => window.__world.night() > 0.95, null, { timeout: 60000 });
    await step('dawn', 2);
    if ((await sp.evaluate(() => window.__world.night())) > 0.5) fail('it is still night at the end of the wait');
    await shot('extra-dawn', 3500);
    await toTarget();
    await finished('dawn');
    if ((await sp.textContent('#road-count')) !== '18/27') fail('the quiet scene was counted as a story');
    if ((await sp.evaluate(() => window.__world.next())) !== 'emmaus') fail('the road does not go on to Emmaus');
    if ((await sp.evaluate(() => window.__world.roadLit())) !== lit) fail('the quiet scene lit stars of the road');
    console.log('PASS quiet scene: a night in the garden, and the stone rolled aside');

    // 엠마오 가는 길: beside the light, with everything told; it waits for whoever falls behind.
    await startAt(0, 571, 'emmaus');
    await toTarget();
    await press();
    await step('emmaus', 1);
    await at(0, 580);
    await meterOk(false);
    if (!/뒤처졌어요/.test(await sp.textContent('#run-p'))) fail('nobody said the walker fell behind');
    await stay(1, 1.5);
    await step('emmaus', 2);
    await shot('extra-emmaus-door');
    await toTarget();
    await press();
    await step('emmaus', 3);
    await toTarget();
    await press();
    await step('emmaus', 4);
    await shot('extra-emmaus-known', 900);
    await toTarget();
    await finished('emmaus');
    await shot('extra-emmaus');
    if ((await sp.textContent('#road-count')) !== '19/27') fail('story count');
    console.log('PASS extra story: side by side with the light');

    // 물가의 아침: twice nothing on the left, nothing there a third time, then the full net.
    await startAt(94, 742, 'shore');
    await toTarget();
    await press();
    await step('shore', 1);
    await toTarget();
    await press();
    await press();
    await step('shore', 2);
    await press();
    if ((await sp.evaluate(() => window.__world.story().step)) !== 2) fail('the left side was not empty');
    await sp.waitForFunction(() => /오른쪽에 던져 보라고/.test(document.getElementById('toast').textContent), null, { timeout: 30000 });
    await at(151, 739.8);
    await press();
    await step('shore', 3);
    await shot('extra-shore-full', 2500);
    // Pulling without a rest strains the net and brings nothing in.
    await sp.waitForSelector('#btn-act:not([hidden])', { state: 'attached', timeout: 60000 });
    await sp.evaluate(() => {
      for (let i = 0; i < 4; i++) window.__world.act();
    });
    await meterOk(false);
    const told = await sp.textContent('#toast');
    if (!/팽팽/.test(told)) fail(`no word about the tight net: ${told}`);
    for (let i = 0; i < 20 && (await sp.evaluate(() => window.__world.story().step)) === 3; i++) {
      await meterOk(true);
      await press();
    }
    await step('shore', 4);
    await toTarget();
    await press();
    await step('shore', 5);
    await toTarget();
    await press();
    await finished('shore');
    await shot('extra-shore', 3000);
    if ((await sp.textContent('#road-count')) !== '20/27') fail('story count');
    console.log('PASS extra story: a net that must not tear, and breakfast on the shore');

    // 룻의 이삭: at the heels of the reapers nothing goes on; behind them the basket fills.
    await startAt(-79, 57.5, 'ruth');
    await toTarget();
    await press();
    await step('ruth', 1);
    await sp.waitForFunction(() => window.__world.storyTarget() !== null, null, { timeout: 60000 });
    await stay(1, 0);
    await step('ruth', 2);
    await toTarget();
    for (let i = 0; i < 3; i++) await press();
    await step('ruth', 3);
    await shot('extra-ruth-heap');
    await toTarget();
    await press();
    await finished('ruth');
    await shot('extra-ruth', 3000);
    if ((await sp.textContent('#road-count')) !== '21/27') fail('story count');
    if ((await sp.evaluate(() => window.__world.roadLit())) <= lit) fail('the finished stories did not light the road');
    console.log('PASS extra story: gleaning behind the reapers');
    await sp.close();
  }

  // The three stories after the lake, on top of all the others. The last one ends the road where it began.
  const TO_SHORE = [
    ...EIGHT, 'zacchaeus', 'water', 'jonah', 'sower', 'babel', 'joseph', 'star', 'elijah', 'nehemiah', 'david', 'ruth', 'dawn', 'emmaus', 'shore',
  ];
  if (part('acts-1')) {
    const { sp, toTarget, step, finished, startAt, shot, press } = await storyPage(TO_SHORE);
    if ((await sp.evaluate(() => window.__world.next())) !== 'pentecost') fail('whoever comes from the lake is not led on');
    const hint = (re) => sp.waitForFunction((r) => new RegExp(r).test(document.getElementById('run-p')?.textContent ?? ''), re, { timeout: 60000 });

    // 오순절 아침: the wind, the little lights, then five greetings at the right moment.
    await startAt(62, 702, 'pentecost');
    await toTarget();
    await press();
    await step('pentecost', 1);
    await shot('acts-wind', 1800);
    await shot('acts-flames', 2200);
    await toTarget();
    await sp.waitForSelector('#btn-act:not([hidden])', { state: 'attached', timeout: 60000 });
    // E at the wrong word changes nothing.
    await hint('기다려요');
    await sp.evaluate(() => new Promise((done) => {
      const go = () => {
        if (/기다려요/.test(document.getElementById('run-p').textContent)) window.__world.act();
        if (/아직 말이 달라요/.test(document.getElementById('toast').textContent)) return done();
        requestAnimationFrame(go);
      };
      go();
    }));
    await shot('acts-words', 300);
    for (let i = 0; i < 5; i++) {
      await toTarget();
      await sp.evaluate((n) => new Promise((done) => {
        const go = () => {
          const w = window.__world;
          if (w.story()?.step !== 1 || !document.getElementById('run-p').textContent.includes(`${n}/5`)) return done();
          if (/지금이에요/.test(document.getElementById('run-p').textContent)) w.act();
          requestAnimationFrame(go);
        };
        go();
      }), i);
      if (i === 1) await shot('acts-greeted', 300);
    }
    await step('pentecost', 2);
    await toTarget();
    await press();
    await finished('pentecost');
    await shot('acts-table', 3000);
    if ((await sp.textContent('#road-count')) !== '22/27') fail('story count');
    console.log('PASS story: five neighbours understood');
    await sp.close();
  }
  if (part('acts-2')) {
    const { sp, toTarget, step, finished, startAt, shot, press } = await storyPage([...TO_SHORE, 'pentecost']);
    const hint = (re) => sp.waitForFunction((r) => new RegExp(r).test(document.getElementById('run-p')?.textContent ?? ''), re, { timeout: 60000 });

    // 저절로 열린 문: a step in the quiet brings the walker back; walking only while they snore gets him out.
    await startAt(124, 677, 'freed');
    if ((await sp.evaluate(() => window.__world.player().x)) < 148) fail('the story does not begin in the cell');
    await shot('acts-cell', 1500);
    await toTarget();
    await press();
    await step('freed', 1);
    await shot('acts-sneak', 1500);
    // The snoring counts frames, and a small picture is drawn faster.
    await sp.setViewportSize({ width: 640, height: 400 });
    await hint('가만히 서요');
    await sp.keyboard.down('KeyW');
    await sp.waitForFunction(() => /뒤척여요/.test(document.getElementById('toast').textContent), null, { timeout: 60000 });
    await sp.keyboard.up('KeyW');
    if ((await sp.evaluate(() => window.__world.story().step)) !== 1) fail('the story moved on after a noise');
    await sp.evaluate(() => new Promise((done, late) => {
      setTimeout(() => late(new Error('still in the yard after 150 s')), 150000);
      const press = (type) => document.body.dispatchEvent(new KeyboardEvent(type, { code: 'KeyW', key: 'w', bubbles: true }));
      let down = false;
      const go = () => {
        const w = window.__world;
        const walk = w.story()?.step === 1 && /지금 살금살금/.test(document.getElementById('run-p').textContent);
        if (walk !== down) press((down = walk) ? 'keydown' : 'keyup');
        if (w.story()?.step !== 1) return done();
        requestAnimationFrame(go);
      };
      go();
    }));
    await step('freed', 2);
    await sp.setViewportSize({ width: 1280, height: 800 });
    await shot('acts-gate', 1600);
    await toTarget();
    await step('freed', 3);
    await toTarget();
    await press();
    await press();
    await shot('acts-knock', 900);
    await press();
    await finished('freed');
    await shot('acts-home', 2600);
    if ((await sp.textContent('#road-count')) !== '23/27') fail('story count');
    console.log('PASS story: past the sleepers and home');
    await sp.close();
  }
  if (part('acts-3')) {
    const { sp, sw, at, toTarget, step, finished, startAt, shot, press } = await storyPage([...TO_SHORE, 'roof', 'pentecost', 'damascus', 'freed', 'voyage']);
    // 새 하늘과 새 땅: round the twelve gates, the water, three leaves, and the night is over.
    await startAt(-9, 11, 'newcity');
    await shot('acts-gates', 3500);
    for (let i = 0; i < 12; i++) {
      await toTarget();
      await sp.waitForFunction((n) => window.__world.story()?.step === 1 || document.getElementById('run-p').textContent.includes(`${n}/12`), i + 1, { timeout: 30000 });
    }
    await step('newcity', 1);
    await toTarget();
    await shot('acts-city', 1500);
    await press();
    await step('newcity', 2);
    await shot('acts-river', 3500);
    for (let i = 0; i < 3; i++) {
      await toTarget();
      await press();
    }
    await finished('newcity');
    await at(0, 10);
    await sp.evaluate(() => window.__world.lookAt(0, 0));
    await sp.waitForFunction(() => window.__world.night() < 0.05, null, { timeout: 60000 });
    await shot('acts-day', 3000);
    if ((await sp.textContent('#road-count')) !== '27/27') fail('story count');
    await sp.waitForFunction(() => /새 하늘과 새 땅까지 모두 걸었어요/.test(document.getElementById('toast').textContent), null, { timeout: 60000 });
    await sw(0);
    console.log('PASS story: a city without night, and the road is walked');
    await sp.close();
  }

  // The three that came last: over the roof, by ear, and through the storm.
  if (part('ways-1')) {
    const { sp, toTarget, step, finished, startAt, shot, press } = await storyPage(TO_SHORE);
    // 지붕을 연 친구들: carried to a full door, up on the roof, and down again on four ropes.
    await startAt(-78, 706, 'roof');
    await shot('ways-mat', 1500);
    await toTarget();
    await press();
    await step('roof', 1);
    await shot('ways-carry', 1500);
    await toTarget();
    await step('roof', 2);
    await shot('ways-packed', 1500);
    await toTarget();
    await press();
    await step('roof', 3);
    await sp.waitForFunction(() => window.__world.player().y > window.__world.camera().y - 14 && window.__world.storyTarget() === null || window.__world.player().y > 3, null, { timeout: 30000 });
    await shot('ways-roof', 2000);
    for (let i = 0; i < 3; i++) await press();
    await step('roof', 4);
    await sp.waitForSelector('#ropes:not([hidden])');
    await shot('ways-ropes', 1500);
    // The same rope twice would tip him: refused, and after two refusals the right one is shown.
    for (let i = 0; i < 3; i++) await sp.keyboard.press('Digit1');
    if (!/기울어요/.test(await sp.textContent('#rope-say'))) fail('a rope let out too far was not refused');
    if ((await sp.locator('#ropes button.help').count()) !== 1) fail('no help after two refusals');
    await shot('ways-tilt', 300);
    for (let i = 0; i < 40; i++) {
      const k = await sp.evaluate(() => window.__world.rope());
      if (k === null || (await sp.evaluate(() => window.__world.story()?.step)) !== 4) break;
      // Half by key, half by tap.
      if (i % 2) await sp.keyboard.press(`Digit${k + 1}`);
      else await sp.evaluate((n) => document.querySelectorAll('#ropes button')[n].click(), k);
      if (i === 8) await shot('ways-half', 700);
    }
    await step('roof', 5);
    if (await sp.isVisible('#ropes')) fail('the ropes stayed on the screen');
    await shot('ways-up', 1300);
    await sp.waitForFunction(() => window.__world.player().x > -87, null, { timeout: 60000 });
    await toTarget();
    await press();
    await finished('roof');
    await shot('ways-walks', 2500);
    if ((await sp.textContent('#road-count')) !== '22/27') fail('story count');
    if ((await sp.evaluate(() => window.__world.next())) !== 'pentecost') fail('the road does not go on past what is done');
    console.log('PASS story: four friends and a roof');
    await sp.close();
  }
  if (part('ways-2')) {
    const { sp, sw, toTarget, step, finished, startAt, shot, press } = await storyPage([...TO_SHORE, 'pentecost']);
    const hint = (re) => sp.waitForFunction((r) => new RegExp(r).test(document.getElementById('run-p')?.textContent ?? ''), re, { timeout: 60000 });
    if ((await sp.evaluate(() => window.__world.next())) !== 'damascus') fail('the road does not go on to the bright light');
    // 눈부신 길: white all round, and the voice says where to go.
    await startAt(84, 651, 'damascus');
    await shot('ways-road', 1500);
    await toTarget();
    await step('damascus', 1);
    await sp.waitForFunction(() => Number(document.getElementById('glare').style.opacity) > 0.95, null, { timeout: 30000 });
    if (await sp.evaluate(() => getComputedStyle(document.querySelector('.hud-map')).visibility) !== 'hidden') fail('the map still shows the way');
    await shot('ways-glare', 1200);
    const turned = (dx, dz) => sp.evaluate(([a, b]) => {
      const { x, z } = window.__world.player();
      const [tx, tz] = window.__world.storyTarget();
      const [vx, vz] = [tx - x, tz - z];
      window.__world.lookAt(x + vx * a - vz * b, z + vz * a + vx * b);
    }, [dx, dz]);
    await turned(-1, 0);
    await hint('뒤에서');
    await turned(0, -1);
    await hint('오른쪽에서');
    await turned(0, 1);
    await hint('왼쪽에서');
    await shot('ways-ear', 500);
    // Walk to the voice with the keys, turning toward it, all the way to the house.
    await sp.setViewportSize({ width: 640, height: 400 });
    await turned(1, 0);
    await hint('앞에서');
    await sp.keyboard.down('KeyW');
    const until = Date.now() + 150000;
    while ((await sp.evaluate(() => window.__world.story().step)) === 1) {
      if (Date.now() > until) fail('never led to the house');
      await turned(1, 0);
      await sp.waitForTimeout(80);
    }
    await sp.keyboard.up('KeyW');
    await sp.setViewportSize({ width: 1280, height: 800 });
    await step('damascus', 2);
    await toTarget();
    await press();
    await step('damascus', 3);
    await shot('ways-visitor', 5200);
    await press();
    await step('damascus', 4);
    await sp.waitForFunction(() => document.getElementById('glare').hidden, null, { timeout: 30000 });
    await shot('ways-sees', 400);
    for (let i = 0; i < 3; i++) {
      await toTarget();
      if (!i) await shot('ways-wary', 1200);
      await press();
    }
    await finished('damascus');
    await shot('ways-named', 2500);
    if ((await sp.textContent('#road-count')) !== '23/27') fail('story count');
    await sw(0);
    console.log('PASS story: led by a voice');
    await sp.close();
  }
  if (part('ways-3')) {
    const { sp, sw, toTarget, step, finished, startAt, shot, press, here } = await storyPage([...TO_SHORE, 'pentecost', 'damascus', 'freed']);
    if ((await sp.evaluate(() => window.__world.next())) !== 'voyage') fail('the road does not go on to the ship');
    // 바울의 배: aboard, through the storm at the helm, bread, and everyone ashore by the fire.
    await startAt(139, 630, 'voyage');
    await toTarget();
    await shot('ways-pier', 1500);
    await press();
    await step('voyage', 1);
    if ((await here()).r !== '폭풍 속의 배') fail('not on the ship');
    await shot('ways-aboard', 1800);
    await toTarget();
    await press();
    await step('voyage', 2);
    await shot('ways-gale', 3500);
    await sp.setViewportSize({ width: 640, height: 400 });
    // Holding one side lets the waves over, and loses nothing.
    await sp.keyboard.down('KeyD');
    await sp.waitForFunction(() => /파도가 넘어왔어요/.test(document.getElementById('toast').textContent), null, { timeout: 60000 });
    await sp.keyboard.up('KeyD');
    if ((await sp.evaluate(() => window.__world.story().step)) !== 2) fail('the storm ended by itself');
    await sp.evaluate(() => new Promise((done, late) => {
      setTimeout(() => late(new Error('still in the storm after 150 s')), 150000);
      const press = (type, code) => document.body.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true }));
      let held = null;
      const go = () => {
        const w = window.__world;
        const m = w.story()?.step === 2 ? w.meter() : null;
        const want = !m ? null : m.at > 0.56 ? 'KeyA' : m.at < 0.44 ? 'KeyD' : null;
        if (want !== held) {
          if (held) press('keyup', held);
          if (want) press('keydown', want);
          held = want;
        }
        if (w.story()?.step !== 2) return done();
        requestAnimationFrame(go);
      };
      go();
    }));
    await step('voyage', 3);
    await sp.setViewportSize({ width: 1280, height: 800 });
    await shot('ways-calm', 2500);
    await toTarget();
    await press();
    await step('voyage', 4);
    if ((await here()).p.z > 420) fail('not ashore on the city island');
    await shot('ways-swim', 3500);
    for (let i = 0; i < 4; i++) {
      await toTarget();
      await press();
      if (i === 1) await shot('ways-hand', 400);
    }
    await step('voyage', 5);
    await toTarget();
    for (let i = 0; i < 3; i++) await press();
    await finished('voyage');
    await shot('ways-fire', 3000);
    if ((await sp.textContent('#road-count')) !== '25/27') fail('story count');
    await sw(0);
    console.log('PASS story: held through the storm, and nobody lost');
    await sp.close();
  }

  // Phone, English and the story of the blank map.
  if (part('pages')) {
    const phone = await browser.newPage({ locale: 'ko-KR', viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    watch(phone);
    await phone.goto(BASE, { waitUntil: 'domcontentloaded' });
    await phone.waitForFunction(() => window.__world, null, { timeout: 60000 });
    await phone.click('#enter');
    if (!(await phone.isVisible('#joy'))) fail('touch joystick is not shown on a phone');
    await phone.evaluate(() => window.__world.warpTo(-5, 31));
    await rest(phone, 0);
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

    // English: a browser without Korean gets an English world, down to the last label. The photo is
    // made and saved here, and the button goes back to Korean.
    const en = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 800 }, acceptDownloads: true });
    watch(en);
    await en.goto(BASE, { waitUntil: 'domcontentloaded' });
    await en.waitForSelector('#enter:not([disabled])', { timeout: 60_000 });
    const hangul = () =>
      en.evaluate(() => {
        const found = [];
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('script, #btn-lang')) found.push(walk.currentNode.nodeValue);
        for (const el of document.querySelectorAll('[aria-label]:not(#btn-lang), [title], [alt]')) found.push(el.getAttribute('aria-label') ?? '', el.getAttribute('title') ?? '', el.getAttribute('alt') ?? '');
        return found.filter((t) => /[가-힣]/.test(t));
      });
    const english = async (where) => {
      const left = await hangul();
      if (left.length) fail(`Korean left ${where}: ${left.join(' | ')}`);
    };
    if ((await en.getAttribute('html', 'lang')) !== 'en' || (await en.textContent('#intro h1')) !== 'Portfolio World') fail('no English first screen');
    await english('on the first screen');
    await en.click('#enter');
    await rest(en, 800);
    await english('in the story list');
    await en.evaluate(() => window.__world.warp('qa'));
    await en.waitForSelector('#card [data-try]');
    await english('on a card');
    await en.click('#card [data-try]');
    await en.waitForSelector('#room[open]');
    await english('in a try');
    await en.keyboard.press('Escape');
    await en.waitForFunction(() => window.__world.trial() === null && document.activeElement.id === 'world', null, { timeout: 30_000 });
    await en.keyboard.press('KeyP');
    await en.waitForSelector('#photo-room[open]', { timeout: 30_000 });
    await english('on the postcard');
    const [file] = await Promise.all([en.waitForEvent('download'), en.click('#photo-room [download]')]);
    if (!/^portfolio-world-\d{8}-\d{4}\.png$/.test(file.suggestedFilename())) fail(`photo name ${file.suggestedFilename()}`);
    const size = await en.evaluate(() => [document.querySelector('.photo').naturalWidth, document.querySelector('.photo').naturalHeight].join('x'));
    if (size !== '1688x1194') fail(`photo size ${size}`);
    if (process.env.E2E_SHOTS) await en.screenshot({ path: `${process.env.E2E_SHOTS}/photo.png` });
    await en.keyboard.press('Escape');
    await en.waitForFunction(() => !document.getElementById('photo-room').open && document.activeElement.id === 'world');
    await en.click('#btn-lang');
    await en.waitForFunction(() => document.documentElement.lang === 'ko');
    await en.waitForSelector('#enter:not([disabled])', { timeout: 60_000 });
    if ((await en.textContent('#intro h1')) !== '포트폴리오 월드') fail('the button did not bring Korean back');
    await en.close();
    console.log('OK: English world, postcard saved, back to Korean');

    // 빈 지도를 채워라: the story through the five buildings. Two of them were solved on an earlier
    // visit (their layer is there for the taking); the tile factory and the lookout are played here.
    const jp = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1280, height: 800 } });
    watch(jp);
    await jp.addInitScript(() => {
      if (!localStorage.getItem('duduri97-world-trials')) localStorage.setItem('duduri97-world-trials', '["qa","sql","twin"]');
    });
    const jEnter = async () => {
      await jp.goto(BASE, { waitUntil: 'domcontentloaded' });
      await jp.waitForSelector('#enter:not([disabled])', { timeout: 60_000 });
      await jp.click('#enter');
    };
    const jStep = (n) => jp.waitForFunction((k) => window.__world.journey() === k, n, { timeout: 60_000 });
    const jNear = (key) => jp.waitForFunction((k) => window.__world.nearby() === k && !!document.querySelector('#card [data-try]'), key, { timeout: 60_000 });
    const jAct = (i = 0) => jp.locator('#room .room-acts > *').nth(i).click();
    await jEnter();
    await unfold(jp, 'fold-play');
    await jp.click('#journey-btn');
    await jStep(0);
    await jNear('map');
    await jp.click('#card [data-try]');
    await jStep(1);
    for (const [i, key] of [[1, 'qa'], [2, 'sql']]) {
      await jAct(); // straight to the next building
      await jNear(key);
      await jp.click('#card [data-try]');
      await jAct(); // solved before: take the layer
      await jStep(i + 1);
    }
    // Closed and opened again, it goes on from the same building.
    await jEnter();
    if ((await jp.textContent('#journey-go')) !== '이어서 4/6') fail('the story of the map lost its place');
    await unfold(jp, 'fold-play');
    await jp.click('#journey-btn');
    await jStep(3);
    await jNear('api');
    await jp.click('#card [data-try]');
    const order = jp.locator('#room .order');
    await order.nth(0).click();
    await order.nth(1).click();
    await jAct();
    if ((await order.nth(0).isDisabled()) || !(await jp.textContent('#room .oven-count')).includes('구운 횟수 0번')) fail('different tiles were baked together');
    await order.nth(1).click();
    for (const same of [[2, 4], [1, 5], [3]]) {
      for (const i of same) await order.nth(i).click();
      await jAct();
    }
    await jAct(); // 32 at once, one bake
    await jAct();
    await jp.locator('#room .index-card').nth(1).click();
    await jAct();
    await jStep(4);
    await jAct();
    await jNear('twin');
    await jp.click('#card [data-try]');
    await jAct();
    await jStep(5);
    await jAct();
    await jNear('map');
    await jp.click('#card [data-try]');
    const own = jp.locator('#room .piece .b.own');
    await own.first().focus();
    await jp.keyboard.press('Enter');
    if (!(await jp.textContent('#room .room-say')).includes('납작')) fail('a height was given away in 2D');
    await jAct();
    const floors = await own.evaluateAll((l) => l.map((g) => Number(g.getAttribute('aria-label').match(/(\d+)층/)[1])));
    await own.nth(floors.indexOf(Math.max(...floors))).focus();
    await jp.keyboard.press('Enter');
    await jAct(); // back to 2D
    await jAct(); // result
    if ((await jp.evaluate(() => window.__world.trialsDone().length)) !== 5) fail('the two new tries are not remembered');
    await jAct(); // the finished map
    if ((await jp.locator('#room .deeds a').count()) !== 5) fail('the last page does not link all five projects');
    await jAct();
    await jp.waitForFunction(() => window.__world.journey() === null && window.__world.trial() === null);
    if ((await jp.textContent('#journey-go')) !== '✓ 다시 하기') fail('the finished map is not remembered');
    await jp.close();
    console.log('PASS the blank map: resume, take a solved layer, bake tiles once, 2D to 3D, five links');
  }

  // The night without lights.
  if (part('outage')) {
    // 불 꺼진 밤: five things to put right in the dark, each with a wrong answer first where there is one.
    const op = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1280, height: 800 } });
    watch(op);
    const oEnter = async () => {
      await op.goto(BASE, { waitUntil: 'domcontentloaded' });
      await op.waitForSelector('#enter:not([disabled])', { timeout: 60_000 });
      await op.click('#enter');
    };
    const oOpen = async (n, key) => {
      await op.waitForFunction((k) => window.__world.outage() === k, n, { timeout: 60_000 });
      await op.waitForFunction((k) => window.__world.nearby() === k && !!document.querySelector('#card [data-try]')?.textContent.includes('🚨'), key, { timeout: 60_000 });
      await op.click('#card [data-try]');
      await op.waitForSelector('#room[open]');
    };
    const oAct = (i = 0) => op.locator('#room .room-acts > button').nth(i).click();
    const says = async (word) => {
      if (!(await op.textContent('#room .room-say'))?.includes(word)) fail(`the room should say ${word}: ${await op.textContent('#room .room-say')}`);
    };
    const power = () => op.evaluate(() => window.__world.power());
    await oEnter();
    await unfold(op, 'fold-play');
    await op.click('#outage-btn');
    await op.waitForFunction(() => window.__world.night() > 0.95 && Object.values(window.__world.power()).every((p) => p < 0.1), null, { timeout: 90_000 });
    if (await op.isVisible('#outage-btn')) fail('a story can be started twice');
    await oOpen(0, 'twin');
    const machine = op.locator('#room .machine');
    await machine.nth(8).click();
    await says('되감아'); // the right one, but nobody can know yet
    await op.fill('#room .minute input', '16');
    await machine.nth(0).click();
    await says('멀쩡');
    await machine.nth(8).focus();
    await op.keyboard.press('Enter');
    await says('찾았어요');
    await oAct();
    if ((await op.locator('#room .town .on').count()) !== 1) fail('one neighbourhood should be lit');
    await oAct();
    // The lights come back before the story moves on.
    await op.waitForFunction(() => window.__world.power().twin > 0.6, null, { timeout: 60_000 });
    if ((await power()).sql > 0.1) fail('the library should still be dark');
    await oOpen(1, 'api');
    const answer = op.locator('#room .index-card');
    await answer.nth(1).click();
    await says('구멍');
    await answer.nth(0).click();
    await oAct();
    await answer.nth(0).click();
    await says('조금 전');
    await oAct();
    await answer.nth(0).click();
    await says('25분');
    await answer.nth(2).click();
    await oAct();
    // Closed and opened again: the same place, the same night.
    await oEnter();
    if ((await op.textContent('#outage-go')) !== '이어서 3/6') fail('the night lost its place');
    await unfold(op, 'fold-play');
    await op.click('#outage-btn');
    await oOpen(2, 'map');
    await oAct();
    const number = op.locator('#room .numbers button');
    await number.nth(0).click();
    await says('또');
    await number.nth(1).click();
    if ((await op.locator('#room .news .back').count()) !== 4) fail('four missed news should come');
    await oAct();
    await oAct();
    await oOpen(3, 'qa');
    await oAct(1); // two closed places: run
    await oAct();
    await oAct(1); // twelve of forty: no
    await says('12곳');
    await oAct(0);
    await oAct();
    await oAct(0); // an empty book: stop
    await oAct();
    await oAct();
    await oOpen(4, 'sql');
    await oAct(); // too much at once
    await says('막혔어요');
    for (let i = 0; i < 12 && (await op.locator('#room .bundle.big').count()); i++) await op.locator('#room .bundle.big').first().click();
    if ((await op.locator('#room .bundle').count()) !== 7) fail('six cuts should make seven bundles');
    await oAct();
    await oAct();
    await oAct();
    await oOpen(5, 'twin');
    if (Object.values(await power()).some((p) => p < 0.3)) fail('every light should be coming back');
    await answer.nth(1).click();
    const report = await op.textContent('#room .report');
    if (!report.includes('46초 전') || !report.includes('한 달에 한 번')) fail(`the report misses what happened: ${report}`);
    if ((await op.locator('#room .report a').count()) !== 5 || !report.includes('번 만에')) fail('the report should link five features and count the goes');
    await oAct();
    await op.waitForFunction(() => window.__world.outage() === null && window.__world.night() < 0.2, null, { timeout: 90_000 });
    if ((await op.textContent('#outage-go')) !== '✓ 다시 하기') fail('the finished night is not remembered');
    await op.close();
    console.log('PASS the night without lights: wind back, hold on, resume, halt, split, report, morning');
  }

  // The delivery depot, opened by the link on the portfolio's front page.
  if (part('depot')) {
    const dp = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1280, height: 800 } });
    watch(dp);
    await dp.goto(`${BASE}?play=delivery`, { waitUntil: 'domcontentloaded' });
    await dp.waitForSelector('#room[open]', { timeout: 60_000 });
    const act = () => dp.locator('#room .room-acts > button').first().click();
    const card = (i) => dp.locator('#room .index-card').nth(i).click();
    const says = (word) => dp.waitForFunction((w) => document.querySelector('#room .room-say')?.textContent.includes(w), word, { timeout: 30_000 });
    for (let i = 0; i < 5; i++) await act();
    await says('33번째');
    if (!(await dp.textContent('#room .fleet-count')).includes('배달 32건 · 실패 8건')) fail('32 orders should be delivered and 8 fail');
    await card(0);
    await says('65번째');
    await card(1);
    await says('똑같이');
    await card(2);
    await says('32대가 그대로');
    await act();
    if ((await dp.locator('#room .room-acts a').count()) !== 2) fail('the first trouble should link the post and the code');
    await act(); // the next delivery
    await act(); // opens the depot
    await says('29명');
    await card(0);
    await says('여전히 느려요');
    await card(2);
    await says('아무도 안 기다려요');
    await act();
    if ((await dp.locator('#room .facts dd').allTextContents()).join() !== '0.9초,0.18초,0.005초') fail('the measured numbers are not shown');
    await act();
    for (let i = 0; i < 4; i++) await act();
    await says('20건이 나갔어요');
    if (!(await dp.textContent('#room .fleet-count')).includes('배달 20건 · 거절 0건')) fail('two ledgers should let 20 through');
    await card(0);
    await says('5건에서 막혀요');
    await card(1);
    await says('늦었어요');
    await card(2);
    await says('10건만 나가요');
    await act();
    if ((await dp.locator('#room .facts dd').allTextContents()).join() !== '200건,400건,200건') fail('the measured limits are not shown');
    await act(); // the last delivery
    await act();
    await dp.waitForSelector('#room .room-acts button:has-text("3판")');
    await act();
    await says('아직도 1판');
    await card(0);
    await says('첫 판에서 본');
    await card(1);
    await says('아무도 안 와요');
    await card(2);
    await says('건너뛰었어요');
    if ((await dp.locator('#room .notes span').allTextContents()).join() !== '⏭️ 2판 건너뜀,✅ 3판 전함') fail('only the newest news should be told');
    await act();
    await act();
    await dp.waitForFunction(() => window.__world.delivered() === 4 && !document.querySelector('#room[open]'));
    if ((await dp.textContent('#depot-go')) !== '✓ 다시 하기') fail('the solved depot is not remembered');
    // Again on foot: E at the garage.
    // The closed room first puts the walker a few steps back, a moment after it is gone.
    await dp.waitForFunction(() => window.__world.player().z > -20);
    await dp.evaluate(() => window.__world.warpTo(0, -25));
    await rest(dp, 300);
    await dp.keyboard.press('KeyE');
    await dp.waitForSelector('#room[open]');
    await dp.close();
    console.log('PASS the delivery depot: from the link, all four troubles, the measured numbers, again with E');
  }

  // The scooter race, opened by a dare link: countdown, a real ride with the keys, the place, a nickname, the boards.
  // The ranking server is played by the test; with E2E_RANKING=1 the page talks to the one it was built for.
  if (part('race')) {
    const live = !!process.env.E2E_RANKING;
    // A low window: the world leaves out shadows and smooth edges, so a computer without a graphics card can drive.
    const rp = await browser.newPage({ locale: 'ko-KR', viewport: { width: 1000, height: 590 } });
    watch(rp);
    const sent = {};
    const board = [];
    let down = false;
    if (!live) {
      await rp.route(/world-ranking\.[a-z0-9-]+\.workers\.dev\//, (route) => {
        const path = new URL(route.request().url()).pathname.slice(1);
        const say = (status, body) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
        if (route.request().method() === 'POST') sent[path] = JSON.parse(route.request().postData());
        if (down) return say(503, { error: 'database' });
        const place = { week: { rank: 1, total: board.length }, all: { rank: 1, total: board.length } };
        if (path === 'start') return say(200, { ticket: 'test' });
        if (path === 'finish') return say(200, place);
        if (path === 'name') {
          board.push({ name: sent.name.name, steps: sent.finish.steps, device: sent.finish.device, tag: 'abcdef01' });
          return say(200, { ...place, name: sent.name.name, tag: 'abcdef01' });
        }
        if (path === 'forget') return say(200, { removed: board.splice(0).length });
        return say(200, { from: '2026-12-21', week: board, all: board, maker: 1800 });
      });
    }
    await rp.goto(`${BASE}?race=delivery&beat=8900`, { waitUntil: 'domcontentloaded' });
    await rp.waitForSelector('#race-room[open]', { timeout: 60_000 });
    if (!(await rp.textContent('#race-room .race-dare'))?.includes('89.00초')) fail('the dare link does not say what to beat');
    await rp.waitForFunction(() => document.querySelector('.race-board .race-note')?.textContent.includes('첫 번째'), null, { timeout: 15_000 });

    /** Rides with the arrow keys along an open way; slower when few pictures are drawn, and backs off when stuck. */
    const ride = () =>
      rp.evaluate(async () => {
        const way = [[-27, 19], [-12, 13], [3, -2], [18, -17], [33, -32], [36, -47], [39, -62], [54, -74], [69, -80], [84, -86], [99, -101], [111, -113], [126, -125], [138, -140], [153, -152], [168, -167], [180, -182], [193, -193]];
        const canvas = document.getElementById('world');
        const held = new Set();
        const hold = (code, on) => {
          if (held.has(code) === on) return;
          on ? held.add(code) : held.delete(code);
          canvas.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true, cancelable: true }));
        };
        const picture = () => new Promise((r) => requestAnimationFrame(r));
        while (window.__world.race()?.phase !== 'run') await picture();
        let before = { ...window.__world.player(), at: performance.now() };
        let still = 0;
        let back = 0;
        let side = 1;
        for (let race; (race = window.__world.race()); await picture()) {
          const me = window.__world.player();
          const now = performance.now();
          const dt = Math.max(0.001, (now - before.at) / 1000);
          const speed = Math.hypot(me.x - before.x, me.z - before.z) / dt;
          before = { ...me, at: now };
          while (way.length > 1 && Math.hypot(way[0][0] - me.x, way[0][1] - me.z) < 9) way.shift();
          const want = Math.atan2(way[0][0] - me.x, way[0][1] - me.z);
          const off = Math.atan2(Math.sin(want - race.heading), Math.cos(want - race.heading));
          still = speed < 1.5 && race.steps > 100 ? still + dt : 0;
          if (still > 0.8) {
            back = 0.9;
            still = 0;
            side = -side;
          }
          back -= dt;
          // Turning goes on until the next picture, so the wheel is only held when that does not turn too far.
          const enough = Math.max(0.06, dt * 1.3);
          const top = Math.min(26, 2.2 / dt) * (Math.abs(off) > 0.5 ? 0.35 : 1);
          hold('ArrowDown', back > 0 || speed > top * 1.5);
          hold('ArrowUp', back <= 0 && speed < top);
          hold('ArrowRight', back > 0 ? side > 0 : off < -enough);
          hold('ArrowLeft', back > 0 ? side < 0 : off > enough);
        }
        for (const code of [...held]) hold(code, false);
      });
    // And a small one while driving: a big one is drawn too slowly to steer in 90 seconds.
    await rp.setViewportSize({ width: 480, height: 300 });
    await rp.click('#race-room .btn-primary');
    await rp.waitForFunction(() => window.__world.race()?.phase === 'count', null, { timeout: 30_000 });
    if (await rp.isVisible('#quest')) fail('the panel should be out of the way during a race');
    await ride();
    await rp.waitForSelector('#race-room .race-time', { timeout: 15_000 }).catch(async () => fail(`no arrival: ${await rp.textContent('#banner')}`));
    await rp.setViewportSize({ width: 1000, height: 590 });
    const time = await rp.textContent('#race-room .race-time');
    await rp.waitForSelector('#race-room .race-name input', { timeout: 15_000 });
    const said = await rp.textContent('#race-room .room-say');
    if (!said.includes('도전 성공') || !said.includes('1등 기록')) fail(`the arrival says: ${said}`);
    if (!live && (sent.finish.dared !== true || sent.finish.again !== false || sent.finish.path.length !== (Math.ceil(sent.finish.steps / 20) + 1) * 2)) fail('the run was not sent whole');
    console.log(`PASS a race from a dare link, ${time} s`);
    await rp.fill('#race-room .race-name input', '010-1234');
    await rp.press('#race-room .race-name input', 'Enter');
    await rp.waitForSelector('#race-room .race-name .bad');
    await rp.fill('#race-room .race-name input', '달리는 고양이');
    await rp.press('#race-room .race-name input', 'Enter');
    await rp.waitForSelector('#race-room .race-board li.me', { timeout: 15_000 });
    const row = await rp.textContent('#race-room .race-board li.me');
    if (!row.includes('달리는 고양이') || !row.includes(time)) fail(`the own line shows ${row}`);
    await rp.click('#race-room .room-close');
    if (!(await rp.textContent('#race-go')).includes(time)) fail('the best time is not remembered');

    // Stopped with Esc, then off the boards again.
    await unfold(rp, 'fold-play');
    await rp.click('#race-btn');
    await rp.click('#race-room .btn-primary');
    await rp.waitForFunction(() => window.__world.race()?.phase === 'run', null, { timeout: 30_000 });
    await rp.keyboard.press('Escape');
    await rp.waitForFunction(() => !window.__world.race() && !window.__world.riding());
    await unfold(rp, 'fold-play');
    await rp.click('#race-btn');
    await rp.click('#race-room .race-drop');
    await rp.click('#race-room .race-drop');
    await rp.waitForFunction(() => document.querySelector('.race-board .race-note')?.textContent.includes('첫 번째'), null, { timeout: 15_000 });
    await rp.click('#race-room .room-close');
    // The board at the lookout, on foot; without the server the race can still start.
    down = true;
    await rp.evaluate(() => window.__world.warpTo(202, -184));
    await rest(rp, 300);
    await rp.keyboard.press('KeyE');
    await rp.waitForSelector('#race-room[open]');
    if (!live) {
      errors.length = 0;
      await rp.waitForFunction(() => document.querySelector('.race-board .race-note')?.textContent.includes('달리기는 할 수 있어요'), null, { timeout: 15_000 });
      await rp.click('#race-room .btn-primary');
      await rp.waitForFunction(() => window.__world.race()?.phase === 'run' && !window.__world.race().ranked, null, { timeout: 30_000 });
      // The browser itself writes the refused questions to the console.
      errors.splice(0, errors.length, ...errors.filter((e) => !/503/.test(e)));
    }
    await rp.close();
    console.log('PASS a nickname on the boards, taken off again, stopped with Esc, and a race without the server');
  }

  if (errors.length) fail(`page errors: ${errors.slice(0, 3).join(' | ')}`);
  if (strangers.size) fail(`requests outside the portfolio: ${[...strangers].slice(0, 3).join(' | ')}`);
  console.log('PASS no page errors, no outside requests');
  console.log(only ? `ALL PASS (${only})` : 'ALL PASS');
} finally {
  await browser.close();
}

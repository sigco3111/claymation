// The film card on the front page, in a real Chrome: what it says while the set is made, when it is closed halfway,
// when a file does not arrive, and a button pressed too early. Skipped where no Chrome is found.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { serve, launch, findChrome, circle, wait } from './chrome.mjs';

const chrome = findChrome(), skip = chrome ? false : 'no Chrome here (set CHROME to its path)';
const site = fs.mkdtempSync(path.join(os.tmpdir(), 'clay-keep-'));
let srv, browser;
after(() => { browser?.close(); srv?.close(); fs.rmSync(site, { recursive: true, force: true }); });
const card = `(() => { const s = document.querySelector('#shelf'), m = document.querySelector('#making'); return { open: s.open, state: s.dataset.state, heading: document.querySelector('#shelfName').textContent, making: !m.hidden, say: document.querySelector('#makingSay').textContent, status: document.querySelector('#filmState').textContent, retry: !document.querySelector('#retry').hidden, live: !!document.querySelector('#screen canvas[role=img]'), picture: document.querySelector('#savePicture').textContent, count: document.querySelector('#makingCount').textContent, note: document.querySelector('#note').textContent }; })()`;

async function page() {
  if (!browser) { execFileSync(process.execPath, [path.join(import.meta.dirname, '../site/build.mjs'), site]); srv = await serve(site); browser = await launch({ chrome }); }
  const t = await browser.open(); await t.size(1280, 800); await t.send('Browser.setDownloadBehavior', { behavior: 'deny' }).catch(() => {});
  await t.go(`http://127.0.0.1:${srv.address().port}/`); assert.ok((await t.until(`!!document.querySelector('.live')`, 30000)) >= 0, 'the clay came up');
  await t.stroke(circle(380, 440, 90)); await wait(300); return t;
}

test('the card says the film is being made, never that it is ready before it is, and then that it is', { skip, timeout: 180000 }, async () => {
  const t = await page(); await t.click('#keep');
  assert.ok((await t.until(`document.querySelector('#shelf').open`, 1000, 20)) >= 0, 'the card opens at once');
  const first = await t.js(card);
  assert.equal(first.state, 'making'); assert.equal(first.heading, 'Making your film'); assert.ok(first.making); assert.match(first.say, /Rolling the clay|Lighting the set/); assert.equal(first.status, first.say);
  await t.click('#savePicture'); assert.equal((await t.js(card)).picture, 'Saves when it is ready', 'a press too early says what will happen');
  for (let seen = first; !seen.live; seen = await t.js(card)) { assert.notEqual(seen.heading, 'Your film is ready.'); assert.ok(seen.making); assert.match(seen.count, /^$|^([2-9]|\d\d+) pieces shaped$/); await wait(50); }
  const done = await t.js(card);
  assert.equal(done.state, 'ready'); assert.equal(done.heading, 'Your film is ready.'); assert.ok(!done.making); assert.equal(done.status, 'Your film is ready.');
  assert.ok((await t.until(`document.querySelector('#savePicture').textContent === 'Save a picture' && document.querySelector('#note').textContent !== ''`, 15000)) >= 0, 'the picture asked for early was saved once the set was up');
  assert.deepEqual(t.logs, []); await t.close();
});

test('closing the card halfway and opening it again makes the film again, quickly, with no errors', { skip, timeout: 180000 }, async () => {
  const t = await page(); await t.click('#keep'); await wait(400); await t.click('#cross'); await wait(200);
  assert.equal(await t.js(`document.querySelector('#shelf').open`), false);
  await t.click('#keep'); assert.equal((await t.js(card)).state, 'making');
  assert.ok((await t.until(`!!document.querySelector('#screen canvas[role=img]')`, 120000)) >= 0, 'the film came up');
  assert.equal((await t.js(card)).state, 'ready'); assert.deepEqual(t.logs, []); await t.close();
});

test('when part of the film does not arrive, the card says so and Try again works once it does', { skip, timeout: 180000 }, async () => {
  const t = await page(); srv.fail = (url) => url.endsWith('/draw/film.js');
  await t.click('#keep'); assert.ok((await t.until(`document.querySelector('#shelf').dataset.state === 'failed'`, 60000)) >= 0, 'it says it failed');
  const s = await t.js(card); assert.equal(s.heading, 'The film did not come out.'); assert.ok(s.retry); assert.ok(s.making); assert.notEqual(s.say, '');
  srv.fail = () => false; t.logs.length = 0; await t.click('#retry');
  assert.ok((await t.until(`!!document.querySelector('#screen canvas[role=img]')`, 120000)) >= 0, 'Try again made the film');
  assert.equal((await t.js(card)).state, 'ready'); await t.close();
});

test('Draw one for me looks unavailable while it is drawing, and comes back when it is done', { skip, timeout: 180000 }, async () => {
  const t = await page(); await t.click('#one'); await wait(100);
  assert.equal(await t.js(`document.querySelector('#one').getAttribute('aria-disabled')`), 'true');
  assert.ok((await t.until(`!document.querySelector('#one').hasAttribute('aria-disabled')`, 120000)) >= 0, 'the button comes back');
  assert.match(await t.js(`document.querySelector('#say').textContent`), /is on the table$/); await t.close();
});

test('on a phone a finger lifts a sticker out of the box onto the clay, turns the pages of the box, and undo takes the sticker back', { skip, timeout: 180000 }, async () => {
  const t = await page(), worn = `draw.beings.flatMap((b) => b.ops).filter((o) => o.sticker).map((o) => o.sticker).join()`, settled = () => t.until(`draw.beings.every((b) => !b.script && !b.after)`, 30000);
  await t.size(390, 760, { mobile: true }); await t.js(`document.querySelector('#clear').click()`); await t.touch(circle(150, 420, 70)); assert.ok((await t.until(`draw.beings.length === 1 && !draw.beings[0].script`, 60000)) >= 0);
  await t.js(`document.querySelector('#box').click()`);
  const [x, y] = await t.js(`(() => { const r = document.querySelector('#tray [data-name=star]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`), to = await t.js(`draw.where(draw.beings[0], [0, 0.35])`), line = (a, b) => Array.from({ length: 13 }, (_, i) => a.map((v, k) => v + (b[k] - v) * i / 12));
  await t.touch(line([x, y], [x - 120, y + 4])); assert.ok(await t.js(`document.querySelector('#tray').scrollLeft`) > 60, 'along the box it scrolls'); assert.equal(await t.js(worn), '');
  await t.js(`document.querySelector('#tray').scrollLeft = 0`); await wait(900); await t.js(`document.querySelector('#tray').scrollLeft = 0`);
  await t.touch(line([x, y], [to[0], to[1] + 46])); assert.equal(await t.js(worn), 'star'); await settled();
  const [u, v] = await t.js(`draw.beings[0].d.stuck[0].at`); assert.ok(Math.hypot(u, v - 0.35) < 0.12, `it lies where it was let go: ${u}, ${v}`);
  await t.js(`document.querySelector('#undo').click()`); assert.equal(await t.js(worn), ''); assert.deepEqual(t.logs, []); await t.close();
});

test('Show it to others copies a link that opens the same drawing, and points to the thread', { skip, timeout: 180000 }, async () => {
  const t = await page(); await t.js(`Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (s) => { window.copied = s; } } })`);
  await t.click('#keep'); await t.click('#showOthers'); await wait(100);
  const [, link] = (await t.js('window.copied')).match(/^\[Open my drawing\]\(([^()\s]+)\)$/), start = `http://127.0.0.1:${srv.address().port}/#`;
  assert.ok(link.startsWith(start)); assert.match(link, /\.pond$/);
  assert.equal((await t.js(card)).note, 'Link copied. Paste it in the drawings thread on GitHub, with a saved picture if you like.');
  assert.deepEqual(await t.js(`(({ href, target }) => [href, target])(document.querySelector('#note a'))`), ['https://github.com/fournarin/claymation/discussions/32', '_blank']);
  await t.close();
  const u = await browser.open(); await u.size(1280, 800); await u.go(link);
  assert.ok((await u.until(`document.querySelector('#shelf').open`, 30000)) >= 0, 'the link opens on the film');
  assert.equal(await u.js(`getComputedStyle(document.querySelector('#showOthers')).display`), 'none', 'not offered on a film somebody else made'); await u.close();
});

test('the page stays muted after a reload when it was left muted, and can be unmuted again', { skip, timeout: 180000 }, async () => {
  const t = await page(), label = `document.querySelector('#sound').textContent`;
  const reload = async () => { await t.go(`http://127.0.0.1:${srv.address().port}/?again=${Math.random()}`); assert.ok((await t.until(`document.querySelector('#sound').onclick !== null`, 30000)) >= 0, 'the button works'); };
  assert.equal(await t.js(label), '소리 끄기', 'the sound is on for a first visit');
  await t.click('#sound'); assert.equal(await t.js(label), '소리 켜기');
  await reload(); assert.equal(await t.js(label), '소리 켜기', 'still muted');
  await t.click('#sound'); await reload(); assert.equal(await t.js(label), '소리 끄기', 'the sound is back on, and stays on');
  assert.deepEqual(t.logs, []); await t.close();
});

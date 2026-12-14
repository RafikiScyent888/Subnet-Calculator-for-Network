// pindrive.mjs SITE [PAGE] [TOGGLE]: the instructor PIN, driven. The page's source holds no PIN in plain text (no PIN-like name set to
// four digits, and, when CWP_PIN is set, not that number anywhere); a wrong PIN leaves the PIN box open saying so and reveals nothing;
// the right PIN (read from CWP_PIN, never written in this file) closes the box and turns Instructor Mode on; no page errors.
// Run with CWP_PIN set to the instructor PIN: without it the unlock can't be tried and counts as a failure.
// Prints ok/FAIL and PIN DRIVE FAILURES n. (14 December 2026: the PIN had been in the public page in plain text.)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '.', PAGE = process.argv[3] || 'index.html', TOGGLE = process.argv[4] || 'label.instructor-toggle';
const PIN = (process.env.CWP_PIN || '').trim();
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': /\.html?$/.test(rel) ? 'text/html' : rel.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox'] });
let bad = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) bad++; };
const src = fs.readFileSync(path.join(ROOT, PAGE), 'utf8');
const named = src.match(/\b\w*pin\w*\s*[=:]\s*["']\d{4,8}["']/i);
ok(!named, `the page names no PIN in plain text${named ? ' (found ' + named[0].replace(/\d/g, '#') + ')' : ''}`);
if (PIN) ok(!new RegExp('(^|\\D)' + PIN + '(\\D|$)').test(src), 'the instructor PIN appears nowhere in the page');
const ctx = await B.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: 'reduce' }); const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message.split('\n')[0]));
await p.goto('http://127.0.0.1:' + srv.address().port + '/' + PAGE, { waitUntil: 'load' }); await p.waitForTimeout(400);
// "on" is the answers shown: more practice boxes filled than at load (each card's given box is filled from the start; the checkbox
// itself ticks as soon as it is pressed, so it says nothing)
let base = 0;
const state = () => p.evaluate((base) => { const m = document.getElementById('pinModal'), g = document.getElementById('pinModalMsg');
  const shown = [...document.querySelectorAll('#practiceContainer input, .practice-card input')].filter(i => i.value.trim()).length;
  return { open: !!m && !m.hidden && getComputedStyle(m).display !== 'none', on: shown > base, shown, msg: g ? g.textContent.trim() : '' }; }, base);
base = (await state()).shown;
await p.click(TOGGLE); await p.waitForTimeout(200);
let s = await state(); ok(s.open && !s.on, `pressing Instructor Mode opens the PIN box and shows no answer yet (open ${s.open}, ${s.shown} boxes filled)`);
await p.fill('#pinModalInput', '0000'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
s = await state(); ok(s.open && !s.on && /incorrect/i.test(s.msg), `a wrong PIN keeps the box open, says so and reveals nothing (open ${s.open}, ${s.shown} boxes filled, "${s.msg}")`);
if (!PIN) ok(false, 'the right PIN unlocks Instructor Mode: not tried, CWP_PIN is not set');
else { await p.fill('#pinModalInput', PIN); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
  s = await state(); ok(!s.open && s.on, `the right PIN closes the box and shows the answers (open ${s.open}, ${s.shown} boxes filled)`); }
ok(!errs.length, `no page errors${errs.length ? ' (' + errs[0] + ')' : ''}`);
console.log('PIN DRIVE FAILURES', bad); await B.close(); srv.close(); process.exit(bad ? 1 : 0);

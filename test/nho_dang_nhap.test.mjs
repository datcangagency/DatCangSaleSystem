// Nho dang nhap 7 ngay. Chay SAU api.test.mjs. JSDOM_PATH=... node test/nho_dang_nhap.test.mjs
import { createRequire } from 'module'; import fs from 'fs';
const require = createRequire(import.meta.url); const { JSDOM } = require(process.env.JSDOM_PATH || 'jsdom');
const BASE = process.env.BASE || 'http://localhost:8799';
let pass = 0, failn = 0; const ok = (c, n) => { c ? pass++ : failn++; console.log((c ? 'PASS ' : 'FAIL ') + n); };
const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms));
const open = async (saved) => {
  const w = new JSDOM(html, { runScripts: 'dangerously', url: BASE + '/', beforeParse(w) { w.fetch = (u, o) => fetch(BASE + u, o); w.alert = (m) => { throw new Error('alert: ' + m) }; if (saved) w.localStorage.setItem('t', saved); } }).window;
  await wait(); const $ = (i) => w.document.getElementById(i); return { w, $, vis: (i) => !$(i).classList.contains('hidden'), tok: () => w.localStorage.getItem('t') };
};
const a = await open();
ok(a.vis('vLogin'), 'may moi: hien man dang nhap');
a.$('lu').value = 'admin'; a.$('lp').value = 'MatKhauAdmin2026'; a.w.doLogin(); await wait(900);
const t = a.tok(); ok(a.vis('vApp') && !!t, 'dang nhap xong, trinh duyet nho phien');
const b = await open(t); ok(b.vis('vApp') && !b.vis('vLogin'), 'mo lai trang: vao thang');
b.w.doLogout(); await wait(); ok(b.vis('vLogin') && !b.tok(), 'dang xuat: xoa phien da nho');
const c = await open(t); ok(c.vis('vLogin') && !c.tok(), 'phien da dang xuat khong dung lai duoc');
console.log(`\n${pass} dat, ${failn} loi`); process.exit(failn ? 1 : 0);

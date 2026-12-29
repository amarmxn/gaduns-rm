/* Stage Parkiran TSM: gedung parkir mal semi terbuka pada malam hari, beserta orang dan mobilnya.
   Dunia menghadap -z; orang dirakit menghadap -z lalu diputar menghadap pemain. */
'use strict';
const PETAK = 2.5, KOSONG = 7.5; // lebar petak parkir; petak kosong berulang tiap 20 m mulai dari sini, tempat mobil keluar masuk

const Parkiran = {
  gaya: {
    goyah: { pinggul: [0, .74, .16], rebah: .5, kaki: [[[-.25, .5, -.12], [-.3, .22, .04]], [[.25, .5, -.12], [.3, .22, -.06]]], tangan: [[[-.48, 1.12, -.1], [-.8, 1.3, -.16]], [[.48, 1.06, -.12], [.74, .84, -.34]]] },
    belah: { pinggul: [0, .6, .1], rebah: .22, kaki: [[[-.4, .44, -.06], [-.62, .22, .02]], [[.4, .44, -.06], [.62, .22, .02]]], tangan: [[[-.42, 1.22, .0], [-.6, 1.52, -.05]], [[.42, 1.22, .0], [.62, 1.5, -.05]]] },
    rapat: { pinggul: [0, .76, .14], rebah: .36, kaki: [[[-.08, .48, -.12], [-.3, .22, .03]], [[.08, .48, -.12], [.3, .22, .03]]], tangan: [[[-.36, 1.06, -.22], [-.24, 1.1, -.56]], [[.36, 1.06, -.22], [.24, 1.14, -.56]]] },
    duduk: { pinggul: [0, .2, .22], rebah: -.2, kaki: [[[-.22, .36, -.2], [-.3, .24, -.62]], [[.22, .34, -.2], [.34, .24, -.6]]], tangan: [[[-.42, .5, .36], [-.5, .1, .46]], [[.36, .66, -.02], [.14, .92, -.16]]] },
    diam: { pinggul: [0, .86, .02], rebah: .02, kaki: [[[-.14, .5, -.03], [-.15, .125, .02]], [[.14, .5, -.03], [.16, .125, .02]]], tangan: [[[-.34, 1.02, .04], [-.3, .78, -.1]], [[.38, 1.36, -.04], [.46, 1.64, -.12]]] },
    damai: { pinggul: [.04, .86, .02], rebah: .04, kaki: [[[-.12, .5, -.03], [-.14, .125, .02]], [[.18, .52, -.12], [.26, .14, .06]]], tangan: [[[-.4, 1.02, .04], [-.22, .86, -.12]], [[.4, 1.2, -.1], [.26, 1.46, -.3]]] },
    joget: { pinggul: [.05, .8, .04], rebah: .06, kaki: [[[-.2, .5, -.12], [-.24, .125, .02]], [[.24, .5, -.1], [.32, .125, .02]]], tangan: [[[-.42, 1.4, -.02], [-.2, 1.72, -.06]], [[.46, 1.1, -.02], [.62, 1.34, -.16]]] },
    selfi: { pinggul: [0, .86, .02], rebah: .02, kaki: [[[-.13, .5, -.03], [-.15, .125, .02]], [[.15, .5, -.06], [.2, .125, .02]]], tangan: [[[-.36, 1.04, .02], [-.24, 1.3, -.2]], [[.34, 1.24, -.2], [.38, 1.44, -.52]]] },
    gandeng: { pinggul: [0, .82, .02], rebah: .02, kaki: [[[-.13, .48, -.04], [-.14, .125, .02]], [[.13, .48, -.04], [.15, .125, .02]]], tangan: [[[-.36, 1.02, -.02], [-.42, .76, -.06]], [[.36, 1.3, -.08], [.4, 1.56, -.16]]] },
  },
  orang(k, C, pose, o = {}) { // o: x, z, ry (putaran), s (skala), kepala (skala kepala), roda (pakai sepatu roda)
    const q = new Kit(), P = this.gaya[pose], n = Anak.badan(q, C, P), h = new Kit(); Anak.kepala(h, C); if (o.hias) o.hias(h, C); Anak.tempel(q, h, { x: n[0], y: n[1] + .06, z: n[2] - .02, ry: o.toleh || 0, rx: o.tunduk || 0, s: o.kepala || 1, sx: o.kepala || 1 });
    if (o.roda) for (const [, m] of P.kaki) { q.box(m[0], m[1] - .135, m[2] - .06, .05, .04, .3, '#c8ccd4'); for (let i = 0; i < 4; i++) q.cyl(m[0], m[1] - .172, m[2] + .05 - i * .078, .048, .048, .045, o.roda, { rz: Math.PI / 2, n: 10, glow: .35 }); }
    if (o.bawa) o.bawa(q, C, P); Anak.tempel(k, q, { x: o.x || 0, y: o.y || 0, z: o.z || 0, ry: o.ry === undefined ? Math.PI : o.ry, s: o.s || 1, sx: o.s || 1 });
  },
  ciri(rambut, atasan, lain) { return Object.assign(Anak.baru(rambut, 'santai', atasan), { plester: false, sisi: -1, gambar: pick(['lambang', 'pusaran']) }, lain); },
  hati(k, x, y, z, s, c = '#ff4f8b') { for (const e of [-1, 1]) k.ball(x + e * s * .42, y + s * .25, z, s * .56, c, { sz: .5, n: 10, m: 7, glow: .9 }); k.add(new THREE.ConeGeometry(s * .86, s * 1.25, 12), c, { x, y: y - s * .42, z, rx: Math.PI, sz: .5, glow: .9 }); },
  daftarPemula() { const g = acak(['goyah', 'belah', 'rapat', 'goyah', 'rapat', 'belah']); return g.map((p, i) => ({ p, c: this.ciri('helm', pick(['kaus', 'belang', 'hoodie', 'panjang']), { pelindung: true, bawahan: pick(['jogger', 'pendek', 'jin']), lebar: rnd(.94, 1.2) }), roda: ['#ffd21f', '#35c8f0', '#f04a8a', '#7cc93f'][i % 4] })); },
  pemula(k, v) { this.orang(k, v.c, v.p, { z: -.55, roda: v.roda, tunduk: v.p === 'goyah' ? -.1 : 0 }); for (const s of [-1, 1]) { k.box(s * .62, 1.92, -.5, .035, .16, .03, '#fff', { rz: -s * .7, glow: .6 }); k.box(s * .5, 2.04, -.5, .035, .13, .03, '#fff', { rz: -s * .35, glow: .6 }); } },
  terjatuh(k, v) { this.orang(k, v.c, 'duduk', { z: -.45, roda: v.roda, ry: Math.PI + .35 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; k.add(new THREE.OctahedronGeometry(.055), '#ffd21f', { x: Math.sin(a) * .36, y: 1.32 + Math.cos(a) * .03, z: -.62 + Math.cos(a) * .36, glow: 1, flat: 1 }); } },
  daftarDede() { const r = acak(['kuncir', 'kepang', 'mangkok', 'hijab', 'topi', 'kepang', 'kuncir', 'jabrik', 'mangkok', 'topi', 'hijab', 'kupluk']), c = () => ({ warnaRambut: pick(['#17120f', '#2a1a12', '#3a2418']), imut: 1, kacamata: false, pelindung: false, bawahan: pick(['pendek', 'jogger']), lebar: 1.12, sepatu: pick(['#f04a8a', '#35c8f0', '#ffd21f']) }); return Array.from({ length: 6 }, (_, i) => ({ a: this.ciri(r[i * 2], pick(['kaus', 'belang', 'hoodie']), c()), b: this.ciri(r[i * 2 + 1], pick(['kaus', 'belang', 'hoodie']), c()), balon: acak(['#ff4f6d', '#ffd21f', '#35c8f0', '#7cc93f', '#c07bff']), bawa: i % 3, kelinci: i % 2 })); },
  dede(k, v) { // dua anak kecil bergandengan, membawa balon, es krim, atau boneka; sol sepatunya menyala
    const telinga = h => { for (const s of [-1, 1]) { h.ball(s * .1, .66, .02, .07, '#fff', { sy: 2.3, sz: .6, n: 10, m: 8 }); h.ball(s * .1, .66, -.025, .042, '#ff9fc4', { sy: 2.3, sz: .6, n: 8, m: 6 }); } }, sol = (q, C, P) => { for (const [, m] of P.kaki) q.box(m[0], m[1] - .118, m[2] - .055, .15, .03, .35, C.sepatu, { glow: 1 }); };
    [[v.a, -.27, 1], [v.b, .29, -1]].forEach(([C, x, s], i) => this.orang(k, C, 'gandeng', { x, z: -.45 - i * .08, s: i ? .72 : .66, kepala: 1.32, ry: Math.PI + s * .18, hias: v.kelinci === i ? telinga : 0, bawa: sol }));
    const H = [.27 * -1 - .28, 1.02], balon = (x, y, c) => { k.ball(x, y, -.42, .2, c, { sy: 1.18, n: 14, m: 10, glow: .35 }); k.ball(x - .06, y + .09, -.25, .045, '#fff', { n: 6, m: 5, glow: .4 }); k.add(new THREE.ConeGeometry(.04, .06, 6), c, { x, y: y - .25, z: -.42 }); Anak.ruas(k, [x < 0 ? H[0] : .57, x < 0 ? H[1] : 1.0, -.35], [x, y - .26, -.42], .012, .012, '#fff'); };
    if (v.bawa === 0) { balon(-.6, 1.95, v.balon[0]); balon(-.3, 2.15, v.balon[1]); balon(-.78, 2.28, v.balon[2]); }
    else if (v.bawa === 1) { k.add(new THREE.ConeGeometry(.07, .2, 10), '#e2a55a', { x: H[0], y: 1.14, z: -.28, rx: Math.PI }); k.ball(H[0], 1.28, -.28, .09, '#ff9fc4', { n: 10, m: 8 }); k.ball(H[0], 1.39, -.28, .07, '#fff6cf', { n: 10, m: 8 }); balon(.62, 1.98, v.balon[3]); }
    else { k.ball(H[0], 1.02, -.24, .13, '#c98a4e', { n: 10, m: 8 }); k.ball(H[0], 1.22, -.24, .105, '#c98a4e', { n: 10, m: 8 }); for (const s of [-1, 1]) k.ball(H[0] + s * .08, 1.31, -.24, .04, '#a86c36', { n: 8, m: 6 }); k.ball(H[0], 1.2, -.15, .045, '#f3dfb0', { n: 8, m: 6 }); balon(.6, 1.95, v.balon[4]); }
    this.hati(k, .02, 1.72, -.4, .1);
  },
  daftarInflu() { const r = acak(['gondrong', 'hijab', 'belahpinggir', 'kribo', 'kuncir', 'ember']), p = ['damai', 'joget', 'selfi', 'damai', 'joget', 'selfi'], a = ['flanel', 'panjang', 'hoodie', 'panjang', 'hoodie', 'flanel']; return p.map((p, i) => ({ p, c: this.ciri(r[i], a[i], { kacamata: i % 3 === 1, pelindung: false, bawahan: pick(['gombrong', 'jin']), warnaRambut: ['#e0b65a', '#17120f', '#f04a8a', '#5a3420', '#35c8f0', '#17120f'][i], baju: ['#ff7ab0', '#c9a6ff', '#fff6cf', '#ffd21f', '#35c8f0', '#ff9d3c'][i] }) })); },
  influencer(k, v) { // berpose untuk ponsel di depan lampu cincin, atau selfi dengan tongkat
    const hp = (x, y, z, ry, rx = 0) => { k.box(x, y, z, .15, .29, .025, '#17181c', { ry, rx }); };
    if (v.p === 'selfi') { this.orang(k, v.c, 'selfi', { x: -.12, z: -.8, ry: Math.PI - .25 }); Anak.ruas(k, [-.36, 1.44, -.24], [-.4, 1.82, .1], .025, .025, '#23262e'); hp(-.4, 1.95, .12, -.2, -.3); k.box(-.44, 2.03, .139, .035, .035, .012, '#fff', { glow: 1 }); }
    else { this.orang(k, v.c, v.p, { x: -.36, z: -.85, ry: Math.PI + .62 }); const X = .52, Z = -.16, ry = -.92; for (let i = 0; i < 3; i++) { const a = i * 2.094 + .4; Anak.ruas(k, [X, .75, Z], [X + Math.cos(a) * .3, .02, Z + Math.sin(a) * .26], .03, .03, '#23262e'); } k.cyl(X, 1.05, Z, .018, .018, .7, '#23262e', { n: 6 }); k.add(new THREE.TorusGeometry(.27, .045, 8, 26), '#fff6e0', { x: X, y: 1.62, z: Z, ry, glow: 1 }); hp(X, 1.62, Z, ry); }
    k.dec('live', .28, 2.28, -.7, .52, .22, { glow: .9 }); k.box(.28, 2.28, -.715, .54, .24, .02, '#fff', { glow: .5 }); this.hati(k, -.62, 2.2, -.7, .11); this.hati(k, -.42, 2.46, -.7, .075, '#ff8ab8');
  },
  ringan(k, c, o) { // mobil terparkir di latar, sedikit segitiga
    const q = new Kit(), t = o.t; q.ext(t ? [[0, .3], [4.3, .3], [4.3, .85], [3.4, 1.1], [0, 1.1]] : [[0, .3], [4.2, .3], [4.2, .78], [3.1, 1.0], [0, .95]], 1.85, c, { b: 0 }); q.ext(t ? [[.05, 1.1], [3.3, 1.1], [2.65, 1.7], [.15, 1.7]] : [[.15, .98], [3.1, 1.0], [2.4, 1.52], [.5, 1.52]], 1.62, KACA, { b: 0 }); q.ext(t ? [[.15, 1.66], [2.68, 1.66], [2.62, 1.76], [.2, 1.76]] : [[.48, 1.48], [2.42, 1.48], [2.36, 1.56], [.55, 1.56]], 1.64, c, { b: 0 });
    for (const s of [-1, 1]) { q.box(s * .68, .78, .01, .3, .15, .04, '#c22a24', { glow: .4 }); q.box(s * .68, .74, -4.2 - (t ? .1 : 0), .34, .16, .04, '#f4f1e6'); for (const u of [.8, 3.3]) q.cyl(s * .85, .32, -u, .32, .32, .2, '#1a1c23', { rz: Math.PI / 2, n: 9 }); } q.dec('plat', 0, .56, .02, .46, .15); Anak.tempel(k, q, o);
  },
  melintang(k, v) { // mobil keluar dari petak: badan melintang, lampu sein dan lampu mundur menyala
    const q = new Kit(); Jenis[v.j].f(q, v.c); for (const s of [-1, 1]) { q.box(s * .8, .62, .05, .16, .1, .05, '#ffa51f', { glow: 1 }); q.box(s * .5, .62, .05, .12, .1, .05, '#fff', { glow: 1 }); q.box(s * .8, .6, -4.26, .16, .1, .05, '#ffa51f', { glow: 1 }); } Anak.tempel(k, q, { x: v.a * 2.1, z: -.95, ry: v.a * Math.PI / 2 });
  },
  ubin() { // gambar tambahan untuk atlas
    const F = 'px "Lilita One", Impact, sans-serif', tulis = (g, t, x, y, s, c, lebar) => { g.font = s + F; const m = g.measureText(t).width; if (lebar && m > lebar) g.font = s * lebar / m + F; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }, T = (n, w, h, f) => Atlas.tile(n, w, h, f);
    T('live', 72, 32, g => { g.fillStyle = '#ff2f55'; g.fillRect(0, 0, 72, 32); g.fillStyle = '#fff'; g.beginPath(); g.arc(13, 16, 5, 0, 7); g.fill(); tulis(g, 'LIVE', 44, 17, 23, '#fff'); });
    T('maks', 400, 74, (g, w, h) => { g.fillStyle = '#ffd21f'; g.fillRect(0, 0, w, h); g.fillStyle = '#17181c'; for (let i = -1; i < 14; i++) for (const y of [0, h - 11]) { g.beginPath(); g.moveTo(i * 32, y + 11); g.lineTo(i * 32 + 16, y + 11); g.lineTo(i * 32 + 27, y); g.lineTo(i * 32 + 11, y); g.fill(); } tulis(g, 'AWAS KEPALA! MAKS 1 METER', w / 2, h / 2 + 1, 34, '#17181c', w - 24); });
    T('tsm', 300, 130, (g, w, h) => { g.fillStyle = '#231a5c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ff5fb0'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.shadowColor = '#ff5fb0'; g.shadowBlur = 16; tulis(g, 'TSM', w / 2, h / 2 + 4, 108, '#fff'); });
    T('keluar', 150, 46, (g, w, h) => { g.fillStyle = '#0f8f4c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); tulis(g, 'KELUAR', 62, 24, 27, '#fff'); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(112, 13); g.lineTo(136, 24); g.lineTo(112, 35); g.fill(); });
    T('lobi', 190, 46, (g, w, h) => { g.fillStyle = '#5a2fb0'; g.fillRect(0, 0, w, h); tulis(g, 'LOBI MAL', w / 2, 25, 32, '#fff', w - 14); }); T('diskon', 130, 130, (g, w, h) => { g.fillStyle = '#ff3f7f'; g.fillRect(0, 0, w, h); tulis(g, 'DISKON', w / 2, 34, 30, '#fff'); tulis(g, '70%', w / 2, 82, 58, '#ffe14d'); });
    [['zonaA', 'P1', '#ff5a8a'], ['zonaB', 'P2', '#2b8fd6'], ['zonaC', 'P3', '#27a35a']].forEach(([n, t, c]) => T(n, 80, 80, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); tulis(g, t, w / 2, h / 2 + 3, 62, '#fff'); }));
    T('kota', 120, 130, (g, w, h) => { g.fillStyle = '#2c3568'; g.fillRect(0, 0, w, h); for (let y = 0; y < 11; y++) for (let x = 0; x < 9; x++) { const r = Math.random(); g.fillStyle = r < .42 ? pick(['#ffd97a', '#ffc04d', '#ffe9a8']) : '#1c2450'; g.fillRect(6 + x * 12.5, 6 + y * 11.4, 8, 7); } });
  },
};

const motorV = c => ['mobil', 'mpv'].flatMap(j => [-1, 1].map(a => ({ j, a, c: c[a > 0 ? 0 : 1] })));
Object.assign(Jenis, {
  mpv: { w: 1.85, h: 1.76, L: 4.3, v: ['#dfe3e8', '#7f8894', '#8e1f2c', '#23262e'], f(k, c) { // mobil keluarga, langganan parkiran mal
    k.ext([[0, .32], [4.3, .32], [4.3, .82], [4.12, 1.0], [3.35, 1.14], [.06, 1.14], [0, .95]], 1.85, c, { b: .1 }); k.ext([[.06, 1.08], [3.4, 1.08], [2.72, 1.76], [.2, 1.76]], 1.66, c, { b: .1 }); k.ext([[.32, 1.14], [3.12, 1.14], [2.58, 1.64], [.36, 1.64]], 1.7, KACA, { b: .02 }); for (const u of [1.15, 2.05]) k.box(0, 1.4, -u, 1.72, .56, .08, c);
    k.box(0, 1.42, .0, 1.36, .44, .05, KACA, { rx: -.12 }); k.add(new THREE.PlaneGeometry(1.4, .78), KACA, { y: 1.4, z: -3.12, rx: .8, ry: Math.PI }); k.box(0, .43, .03, 1.72, .17, .1, HITAM); k.box(0, .43, -4.32, 1.72, .17, .1, HITAM); k.box(0, .74, -4.31, .9, .16, .06, '#aab1bc'); k.dec('plat', 0, .68, .06, .5, .17); k.dec('plat', 0, .56, -4.38, .5, .17, { ry: Math.PI }); for (const s of [-1, 1]) k.box(s * .72, 1.8, -1.4, .05, .05, 1.9, '#aab1bc'); lampu(k, 4.3, 1.85, .9); k.wheels([.8, 3.4], .35, 1.85); } },
  parkir: { w: 4.2, h: 1.6, L: 1.9, samping: 1, v: motorV(['#e5322d', '#f2f3f5']).concat(motorV(['#2b6fd6', '#ffb01f'])), f(k, v) { Parkiran.melintang(k, v); } },
  pemula: { w: .95, h: 1.85, L: 1.0, orang: 1, goyang: 2.2, v: Parkiran.daftarPemula(), f(k, v) { Parkiran.pemula(k, v); } },
  terjatuh: { w: 1.0, h: .85, L: .9, low: 1, v: Parkiran.daftarPemula().slice(0, 4), f(k, v) { Parkiran.terjatuh(k, v); } },
  dede: { w: 1.25, h: 1.45, L: .9, orang: 1, v: Parkiran.daftarDede(), f(k, v) { Parkiran.dede(k, v); } },
  influencer: { w: 1.5, h: 1.9, L: 1.2, v: Parkiran.daftarInflu(), f(k, v) { Parkiran.influencer(k, v); } },
  ganjal: { w: 2, h: .42, L: .45, low: 1, v: ['x'], f(k) { for (let i = 0; i < 8; i++) k.rb(.02, 0, .4, .4, .27, i % 2 ? '#23262e' : '#ffd21f', { b: .04, x: -.875 + i * .25 }); for (const s of [-1, 1]) k.ball(s * .95, .43, -.22, .045, '#ff8a1f', { glow: 1, n: 8, m: 6 }); } },
  troli: { w: 1.1, h: 1.1, L: 2.3, v: ['#e5322d', '#2b8fd6'], f(k, c) { // sederet troli belanja bertumpuk
    for (let i = 0; i < 4; i++) { const z = -.25 - i * .45; for (const s of [-1, 1]) { for (const y of [.5, .64, .78, .92]) k.box(s * .4, y, z - .1, .025, .025, .8, '#c8ccd4'); k.box(s * .4, .3, z + .1, .035, .5, .035, '#8a929b'); for (const d of [-.3, .28]) k.cyl(s * .34, .08, z + d, .08, .08, .05, '#23262e', { rz: Math.PI / 2, n: 10 }); } for (const y of [.5, .64, .78, .92]) k.box(0, y, z - .5, .8, .025, .025, '#c8ccd4'); k.box(0, .47, z - .1, .8, .025, .8, '#aab1bc'); k.box(0, 1.03, z + .32, .92, .07, .07, c); for (const s of [-1, 1]) k.box(s * .4, .9, z + .28, .03, .3, .03, '#8a929b'); } k.box(0, .78, -.0, .5, .26, .03, c); k.ball(-.15, .72, -.5, .17, '#ffd21f', { n: 10, m: 7 }); k.box(.16, .76, -.5, .26, .36, .22, '#7cc93f'); } },
  gerbangparkir: { w: 7.4, h: 2.7, L: .3, bottom: 1.05, wide: 1, v: ['maks'], f(k, c) {
    for (const s of [-1, 1]) { k.box(s * 4.05, 1.0, -.15, .5, 2, .6, '#ffd21f'); k.box(s * 4.05, 1.5, .16, .34, .4, .04, '#8fe6ff', { glow: 1 }); k.box(s * 4.05, 2.06, -.15, .6, .14, .7, '#23262e'); k.box(s * 3.85, 2.6, -.15, .09, 1.3, .09, '#8a929b'); k.ball(s * 4.05, 2.24, -.15, .13, '#ff4b2f', { glow: 1, n: 10, m: 7 }); }
    k.dec(c, 0, 2.1, -.1, 7.5, 1.1); k.box(0, 2.1, -.14, 7.6, 1.18, .05, '#3a3f49'); for (let i = 0; i < 12; i++) k.box(-3.45 + i * .627, 1.2, -.15, .63, .17, .13, i % 2 ? '#fff' : '#e5322d', { glow: .3 }); for (const x of [-2.8, 0, 2.8]) k.box(x, 1.4, -.15, .03, .3, .03, '#c8ccd4'); } },
});

Dunia.tsm = function (k, v) { // v 0-2: di bawah atap; 3-4: dek terbuka. Kiri dinding mal, kanan pagar dan lampu kota
  const pasang = (a, b, y, c, n = 10, o) => k.strip(a, b, y, c, 0, CH, n, o), atap = v < 3, zona = ['#ff5a8a', '#2b8fd6', '#27a35a'][v % 3], Z = ['zonaA', 'zonaB', 'zonaC'][v % 3];
  pasang(-12, 12, 0, '#59607a', 20); for (const s of [-1, 1]) { pasang(s * 3.98 - .07, s * 3.98 + .07, .014, '#ffd21f', 20); pasang(Math.min(s * 4.2, s * 5.2), Math.max(s * 4.2, s * 5.2), .012, '#2f8f74', 12); for (let z = 1; z < CH; z += 8) k.strip(s * LW / 2 - .06, s * LW / 2 + .06, .014, '#e9ecf7', z, z + 3.4, 2); }
  for (let i = 0; i < 4; i++) { const G = new THREE.CircleGeometry(1, 40); G.rotateX(-Math.PI / 2); k.add(G, '#626b88', { x: -.6, y: .006, z: -(i * 10 + 5), sx: 2.6, sz: 3.6 }); }
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 16; i++) k.box(s * 8.4, .012, -i * PETAK, 5.6, .012, .09, '#e9ecf7');
    for (let i = 0; i < 16; i++) { if (i % 8 === KOSONG / PETAK) continue; if (Math.random() < .66) Parkiran.ringan(k, pick(['#e8eaee', '#23262e', '#8a929b', '#b3242c', '#2b5fb8', '#c9b27a', '#e8eaee']), { t: Math.random() < .5, ...(Math.random() < .6 ? { x: s * 6.1, ry: -s * Math.PI / 2 } : { x: s * 10.5, ry: s * Math.PI / 2 }), z: -(i + .5) * PETAK }); }
    for (let i = 0; i < 4; i++) { const z = i * 10 + 5, x = s * 5.55, h = atap ? 11.5 : 0; if (!h) continue; k.box(x, h / 2, -z, .55, h, .55, '#c9cde0'); k.box(x, 1.6, -z, .58, 1.2, .58, zona); for (let j = 0; j < 4; j++) k.box(x, .13 + j * .25, -z, .6, .25, .6, j % 2 ? '#23262e' : '#ffd21f'); k.dec(Z, x, 2.8, -z + .285, .5, .5, { glow: .8 }); }
    for (let i = 0; i < 2; i++) this.orang(k, s * rnd(4.6, 5), i * 20 + rnd(1, 4), 0);
  }
  // dinding mal di kiri
  const ry = Math.PI / 2, tw = atap ? 11.6 : 4.6; k.add(new THREE.PlaneGeometry(CH, tw, 10, 1), '#aeb4cf', { x: -12, y: tw / 2, z: -CH / 2, ry }); k.box(-11.95, 1.5, -CH / 2, .08, .7, CH, zona, { glow: .3 }); for (const z of [10, 30]) k.dec(Z, -11.9, 3.3, -z, 1.9, 1.9, { ry, glow: .8 });
  if (v === 1) { k.box(-11.8, 2, -20, .5, 4, 8, '#5a2fb0'); k.box(-11.5, 1.7, -20, .1, 3.2, 7, '#ffe9b8', { glow: 1 }); for (const z of [-2.2, 0, 2.2]) k.box(-11.44, 1.7, -20 + z, .1, 3.2, .12, '#5a2fb0'); k.dec('lobi', -11.4, 4.5, -20, 6.4, 1.5, { ry, glow: .9 }); this.orang(k, -10.6, 18.5, 0); this.orang(k, -10.8, 21.5, 0); }
  if (atap) { // pelat atap di atas jalan, balok, lampu neon, pipa, papan arah
    k.box(-3.1, 11.75, -CH / 2, 18.2, .4, CH, '#6d7492'); for (let i = 0; i < 4; i++) { const z = i * 10 + 5; k.box(-3.1, 11.25, -z, 18, .7, .6, '#8a91b0'); for (const x of [-8.6, -.6]) { k.box(x, 10.75, -z - 2.5, .5, .12, 3.6, '#c9cde0'); k.box(x, 10.67, -z - 2.5, .34, .08, 3.5, '#f7fbff', { glow: 1 }); } }
    k.cyl(-3.6, 10.7, -CH / 2, .13, .13, CH, '#e5322d', { rx: Math.PI / 2, n: 8 }); k.cyl(3.4, 10.8, -CH / 2, .3, .3, CH, '#9aa2c0', { rx: Math.PI / 2, n: 10 }); for (const [z, x] of [[v === 0 ? 20 : 30, 0]]) { for (const e of [-1, 1]) k.box(x + e * 1.8, 10.2, -z, .05, 1.6, .05, '#c9cde0'); k.box(x, 9.0, -z - .06, 5.1, 1.62, .1, '#0b5c33'); k.dec('keluar', x, 9.0, -z, 4.9, 1.5, { glow: .9 }); }
  } else { // dek terbuka: gedung mal menjulang di kiri, untaian lampu di atas jalan
    k.box(-23, 13, -CH / 2, 20, 26, CH - .2, '#4a4590'); for (let i = 0; i < 3; i++) k.box(-12.95, 7.4 + i * 5.6, -CH / 2, .2, .3, CH - .4, ['#ff5fb0', '#8f7bff', '#35c8f0'][i], { glow: 1 }); if (v === 3) { k.box(-12.8, 13.4, -20, .3, 7.4, 17.4, '#17123f'); k.dec('tsm', -12.6, 13.4, -20, 16.6, 7, { ry, glow: 1 }); } else for (const [t, z] of [['diskon', 9], ['kota', 20], ['diskon', 31]]) k.dec(t, -12.7, 13, -z, 7.6, 8, { ry, glow: t === 'kota' ? 2 : .8 });
    for (let j = 0; j < 4; j++) { const z = j * 10 + 5; for (const s of [-1, 1]) { k.cyl(s * 5.5, 3.6, -z, .06, .08, 7.2, '#8a91b0', { n: 6 }); } for (let i = 0; i < 13; i++) { const x = -5.4 + i * .9, y = 6.3 + (x / 5.5) ** 2 * .85; k.box(x, y + .1, -z, .92, .02, .02, '#23262e'); k.ball(x, y, -z, .1, i % 2 ? '#ffe9a8' : '#ffc04d', { glow: 1, n: 7, m: 5 }); } }
  }
  // kanan terbuka: pagar, pohon, gedung kota
  k.box(12, .5, -CH / 2, .3, 1, CH, '#c9cde0'); k.box(12, 1.25, -CH / 2, .1, .1, CH, '#ffd21f'); for (let z = 0; z < CH; z += 2.5) k.box(12, 1.1, -z - 1, .08, .4, .08, '#8a929b'); pasang(12, 92, -1.4, '#2c3560', 6); pasang(17, 21, -1.35, '#454d74', 6); for (let i = 0; i < 5; i++) k.box(17.5 + i % 2 * 2.6, -.9, -i * 8 - 3, 1.7, .8, 3.6, pick(['#e5322d', '#e8eaee', '#2b6fd6'])); for (let i = 0; i < 5; i++) { k.box(17.5 + i % 2 * 2.6, -.85, -i * 8 - 1.15, 1.4, .16, .1, '#ff3a2a', { glow: 1 }); }
  for (let i = 0; i < 4; i++) this.pohon(k, 14.5, i * 10 + 3, .95);
  for (let i = 0; i < 4; i++) { const h = [14, 26, 18, 34, 12, 22, 40, 16][(i + v * 3) % 8], w = 8.4, x = 34 + (i * 7 + v * 5) % 16; k.box(x + 5, h / 2 - 1.4, -i * 10 - 5, 10, h, w, '#2c3568'); k.dec('kota', x - .03, h / 2 - 1.4, -i * 10 - 5, w, h, { ry: -ry, glow: 2 }); k.dec('kota', x + 5, h / 2 - 1.4, -i * 10 - 5 + w / 2 + .03, 10, h, { glow: 2 }); if (h > 30) k.ball(x + 5, h - 1, -i * 10 - 5, .4, '#ff4b2f', { glow: 1, n: 8, m: 6 }); }
};

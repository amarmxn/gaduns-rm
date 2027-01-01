/* Ending credits: kamera berjalan di Kiara, tiap jagoan bikin kontennya sendiri. Waktunya mengikuti birama lagu suara/kredit.mp3 (104 bpm, 32 birama, alat/musik-stage.py kredit).
   Kartu: [birama mulai, tulisan kecil, tulisan besar, keterangan, siapa di layar]. Menambah kartu: samakan panjang lagunya. */
'use strict';
const Kredit = {
  BAR: 240 / 104, AKHIR: 32, tambah: 0,
  // nama follower bergulir setelah kartu @thegaduns_: tambah birama (kelipatan 4, paling lama satu putaran lagu), baris dipakai ulang supaya ribuan nama tetap ringan
  siapNama() { const k2 = this.kolom = FOLLOWER.length > 80 ? 2 : 1, n = Math.ceil(FOLLOWER.length / k2), L = this.KARTU, k = L.length - 1; this.tambah = n ? Math.min(32, Math.max(4, Math.ceil((n * 30 + 420) / 75 / this.BAR / 4) * 4)) : 0; L[k][0] = 29 + this.tambah; this.AKHIR = 32 + this.tambah; },
  nama(el) {
    const u = this.t - 29 * this.BAR, D = this.tambah * this.BAR, ada = D > 0 && u >= 0 && u < D; el.hidden = !ada; el.className = this.kolom > 1 ? 'dua' : ''; if (!ada) return false; const H = el.clientHeight, t = 30, k = this.kolom, n = Math.ceil(FOLLOWER.length / k), N = Math.ceil(H / t) + 1;
    while (el.children.length < N) { const r = document.createElement('div'); r.append(document.createElement('span'), document.createElement('span')); el.append(r); }
    const y = u / D * (n * t + H) - H, a = Math.floor(y / t); for (let i = 0; i < el.children.length; i++) { const j = a + i, r = el.children[i]; r.style.transform = `translateY(${(j * t - y).toFixed(1)}px)`; if (r.j !== j) { r.j = j; for (const c of [0, 1]) { const s = j >= 0 && c < k && FOLLOWER[j * k + c]; r.children[c].textContent = s ? '@' + s : ''; } } } return true;
  },
  KARTU: [
    [0, '', 'The Gaduns', 'Rolling Madness', ''],
    [2, 'Dibuat oleh', '@amarmx', '', 'hacker'],
    [4, 'Dibantu oleh', 'Claude Opus\u00a05.6', '', 'robot'],
    [6, 'Hatur nuhun', 'Mang Bulluk', 'Konten: kumpul jam tujuh, datang jam tujuh', 'bulluk'],
    [8, 'Hatur nuhun', 'Faris', 'Konten: tutorial trik kadua', 'faris'],
    [10, 'Hatur nuhun', 'Pak RT', 'Konten: tips awet ngora', 'rt'],
    [12, 'Hatur nuhun', 'Om Tyo', 'Konten: rolling bari ngasuh', 'tyo'],
    [14, 'Hatur nuhun', 'Pak Dosen', 'Konten: naik gunung pakai sepatu roda', 'dosen'],
    [16, 'Hatur nuhun', 'JP', 'Konten: kolab jeung komunitas sabeulah', 'jp'],
    [18, 'Hatur nuhun', 'Maestro', 'Konten: ngedit video, dititah ka AI', 'hacker'],
    [20, 'Hatur nuhun', 'Usan Auditore', 'Konten: mukbang hayam level lima', 'auditor'],
    [22, 'Hatur nuhun', 'Aly', 'Konten: unboxing mainan kai', 'aly'],
    [24, 'Hatur nuhun', 'Mang Opick', 'Konten: reaction gol Persib', 'opik'],
    [26, 'Hatur nuhun ka follower awal', '@thegaduns_', 'Nu pangheulana milu rolling bareng', 'foto'],
    [29, '', 'Nepi ka panggih deui!', 'Tong wacana wae', 'foto'],
  ],
  TRIK: [{ y: 1, g: 'pegang' }, { x: 1, g: 'kumpul' }, { y: 2, g: 'silang', mz: .25 }, { mx: -.3, g: 'bintang' }, { y: -1, mz: .3, g: 'tendang' }, { z: 1, g: 'silang' }, { x: -1, y: 1, mz: .55, g: 'kumpul' }],
  buat(mat, kabut) {
    const S = this.S = new THREE.Scene(), a = new THREE.DirectionalLight('#ffe9c8', 2.6); a.position.set(-3, 5, 7); S.fog = new THREE.Fog(kabut, 45, 125); S.add(a, new THREE.HemisphereLight('#fff', '#c9a99a', 1.9)); this.cam = new THREE.PerspectiveCamera(42, .5, .1, 300);
    this.jalan = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(Dunia.geo.kiara[0], mat); m.frustumCulled = false; S.add(m); return m; }); this.J = new Pelari(mat, 1); S.add(this.J.g);
    this.anak = [0, 1].map(i => { const m = new THREE.Mesh(geoOf('dede', i % Jenis.dede.v.length), mat); Garis.pasang(m); m.frustumCulled = false; S.add(m); return m; });
  },
  mulai(mat, robot, kabut) { this.siapNama(); if (!this.S) this.buat(mat, kabut); if (!this.robot) { this.robot = robot; this.S.add(robot); } this.t = 0; this.tunda = 0; this.i = -1; this.siapa = ''; this.s = 0; },
  kartu(t) { let i = this.KARTU.length; while (--i && this.KARTU[i][0] * this.BAR > t); return i; },
  gambar(dt, T, aspek, tenang) { // mengembalikan true kalau kartunya ganti
    const ganti = this.kartu(this.t) !== this.i; if (ganti) { this.i = this.kartu(this.t); const q = this.KARTU[this.i][4], h = TOKOH.find(t => t.id === q); if (h && this.siapa !== q) { this.J.pakai(h); this.J.g.traverse(o => { o.frustumCulled = false; }); } this.siapa = q; }
    const u = this.t - this.KARTU[this.i][0] * this.BAR, q = this.siapa, J = this.J, jago = q && q !== 'robot' && q !== 'foto'; this.s += dt * 7;
    const n = Math.floor(this.s / CH), sisa = this.s - n * CH, G = Dunia.geo.kiara; this.jalan.forEach((m, i) => { m.geometry = G[(((i - n) % G.length) + G.length) % G.length]; m.position.z = 16 + CH - (i * CH + sisa) + 0; if (m.position.z - CH > 12) m.position.z -= 4 * CH; });
    J.g.visible = jago; if (jago) { const m = 1 - Math.min(1, u / .9), z = -15 * m * m, p = (u - 1.15) / .8, K = this.TRIK[this.i % this.TRIK.length]; let y = 0; J.salto(); if (p > 0 && p < 1) { const s = p * p * (3 - 2 * p), e = Math.sin(p * Math.PI), D = Math.PI * 2; y = 5.2 * p * (1 - p); J.gerak('trik', T * 5, dt, K.g); J.salto((K.y || 0) * D * s, (K.x || 0) * D * s + (K.mx || 0) * e, (K.z || 0) * D * s + (K.mz || 0) * e); } else J.gerak(p <= 0 ? 'lari' : 'jurus', p <= 0 ? T * 6 : T * 2, dt); J.g.position.set(0, y, z); J.g.rotation.y = Math.PI + (p >= 1 ? Math.sin(u * 1.6) * .22 : 0); }
    this.anak.forEach((m, i) => { m.visible = q === 'tyo'; const x = i ? 1.3 : -1.3, e = Math.min(1, Math.max(0, (u - .5) * 1.6)); m.position.set(x, Math.abs(Math.sin(T * 6 + i)) * .16, -12 * (1 - e) - 2.6); m.rotation.y = x < 0 ? .2 : -.2; });
    const c = this.cam, g = tenang ? 0 : 1; c.aspect = aspek; c.fov = Math.min(70, Math.max(40, 2 * Math.atan(.335 / aspek * .62) * 57.3)); c.position.set(Math.sin(T * .7) * .22 * g, 1.75 + Math.sin(T * 1.1) * .06 * g, 7.4 - Math.min(1, u / 4.6) * .7 * g); c.lookAt(0, .95, 0); c.updateProjectionMatrix(); return ganti;
  },
};

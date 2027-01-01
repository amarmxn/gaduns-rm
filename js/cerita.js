/* Story Mode: isi cerita per bab, aturan jagoan terkunci, dan garis akhir 3D. Alur layarnya ada di game.js (cari "STORY MODE").
   Bab yang siap: true bisa dimainkan. Percakapan: [id jagoan, kalimat]; syarat: { Grind: jumlah, Trik: poin tanpa pengali } yang wajib sebelum garis akhir muncul. kawan: ikut menunggu di garis akhir. foto: ditutup foto bersama. */
'use strict';
const Cerita = {
  AWAL: ['bulluk', 'rt'], // bisa dipakai sejak pertama main
  BAB: [
    { id: 'summa', n: 'Summa', hadiah: ['tyo', 'dosen'], jarak: 2050, siap: true, tugas: 'Jemput Om Tyo dan Pak Dosen',
      buka: [
        ['bulluk', 'Jam tujuh kumpul, nya! Urang bikin video rolling bareng di Kiara. Tong wacana wae!'],
        ['dosen', 'Aduh, saya teh tadinya mau naik gunung.'],
        ['bulluk', 'Gunungna moal ka mana-mana, Pak. Ti baheula ge di dinya.'],
        ['tyo', 'Hayu, tapi saya bawa budak, nya. Mun budakna nundutan, saya nu balik.'],
        ['rt', 'Tyo sama Pak Dosen nungguan di tungtung Summa. Hayu, saha nu mapag?'],
      ],
      kabar: [[.34, 'tyo', 'Budak geus nanya wae, iraha jalanna cenah?'], [.68, 'dosen', 'Saya itung nepi ka sapuluh, terus naik gunung, yeuh.']],
      tutup: [
        ['tyo', 'Tah, nepi oge! Untung budak can nundutan.'],
        ['dosen', 'Ya sudah, gunungna minggu depan saja.'],
        ['bulluk', 'Mantap. Nu lain di mana?'],
        ['rt', 'Masih di Papuri. Cenah hiji trik deui.'],
        ['bulluk', 'Ti tadi ge hiji trik deui wae.'],
      ] },
    { id: 'papuri', n: 'Papuri', hadiah: ['hacker', 'aly', 'faris'], jarak: 2050, syarat: { Grind: 8 }, siap: true, tugas: 'Grind 8 kali, jemput Maestro, Aly, Faris',
      buka: [
        ['bulluk', 'Maestro, geus rengse can? Cenah hiji trik deui.'],
        ['hacker', 'Trikna mah hiji, Mang. Nu loba teh deui-na.'],
        ['aly', 'Imah urang jauh, Mang. Mun balik ayeuna, nepi ka imah geus kudu indit deui.'],
        ['faris', 'Urang mah hiji can landing, geus mikiran nu kadua.'],
        ['rt', 'Eta teh trik atawa pamajikan, Ris?'],
        ['hacker', 'Masalahna, pantona dijaga budak skate galak. Kudu dalapan kali grind heula, kakara meunang kaluar.'],
        ['hacker', 'Kuring geus nanya ka AI kumaha carana kaluar. Jawabna: liwat panto.'],
      ],
      kabar: [[.16, 'jahat', 'Ieu tempat aing! Sakali deui oleng, beres maneh!'], [.44, 'hacker', 'Tong sieun ku rail. Rail mah cicing, nu ngudag nu kudu dipikasieun.'], [.74, 'faris', 'Sumanget! Aya nu ningalikeun di sisi, geulis deuih.']],
      tutup: [
        ['aly', 'Nuhun geus mapag, euy. Untung teu kudu nginep.'],
        ['hacker', 'Nginep mah teu nanaon. Nu matak hariwang teh sarapanna, beton kabeh.'],
        ['faris', 'Tadi aya nu nanyakeun ngaran urang. Jodoh ieu mah.'],
        ['rt', 'Eta mah tukang tiket, Ris.'],
        ['bulluk', 'Kari JP jeung Usan. JP teh minggu ieu budak mana?'],
        ['hacker', 'Antosan, Mang. Masih loading.'],
      ] },
    { id: 'tsm', n: 'Parkiran TSM', pendek: 'TSM', hadiah: ['jp', 'auditor'], jarak: 2050, syarat: { Trik: 2500 }, siap: true, tugas: 'Skor trik 2.500, jemput JP dan Usan',
      buka: [
        ['bulluk', 'JP, minggu ieu maneh budak mana? Gaduns atawa komunitas sabeulah?'],
        ['jp', 'Tingali engke, Mang. Kumaha nu ngajak pangheulana we.'],
        ['hacker', 'JP mah siga sinyal WiFi. Deukeut ka dieu nyambung, deukeut ka ditu nyambung.'],
        ['auditor', 'Ke heula, abdi keur ngaudit hayam goreng di TSM. Level lima, can lulus.'],
        ['aly', 'Urang mah ti imah ka TSM tilu kali ganti angkot, dua kali ganti baju.'],
        ['jp', 'Kieu we lah. Lamun trikna alus, urang milu Gaduns.'],
        ['rt', 'Hayu, saha nu mapag? Awas, loba budak leutik di parkiran, ulah katabrak.'],
      ],
      kabar: [[.16, 'satpam', 'Heh! Ieu parkiran, lain tempat rolling!'], [.44, 'jp', 'Lumayan. Tapi komunitas sabeulah ge bisa kitu.'], [.74, 'auditor', 'Abdi geus beres, Mang. Hayamna lulus, letahna nu henteu.']],
      tutup: [
        ['jp', 'Nya enggeus, urang milu Gaduns.'],
        ['bulluk', 'Nepi ka iraha?'],
        ['jp', 'Nepi ka peuting ieu heula, Mang.'],
        ['hacker', 'Screenshot heula, bisi isuk aya pembaruan.'],
        ['auditor', 'Abdi mah milu saha wae, asal aya hayamna.'],
        ['rt', 'Kari Mang Opick. Geus di Kiara can?'],
        ['bulluk', 'Can. Persib heula, cenah.'],
      ] },
    { id: 'kiara', n: 'Kiara', hadiah: ['opik'], jarak: 2050, syarat: { Trik: 2000, Grind: 4 }, kawan: ['bulluk', 'hacker', 'tyo', 'rt'], foto: true, siap: true, tugas: 'Trik 2.000 dan grind 4 kali',
      buka: [
        ['bulluk', 'Alhamdulillah, geus kumpul kabeh di Kiara. Kari Mang Opick.'],
        ['opik', 'Ke heula, Persib can beres. Persib heula, kakara persaudaraan.'],
        ['rt', 'Pick, eta mah siaran ulang.'],
        ['opik', 'Nya bisi ayeuna mah hasilna beda, Pak RT.'],
        ['dosen', 'Sambil nungguan, kita bikin videona heula. Kudu aya trik, kudu aya grind.'],
        ['hacker', 'Kuring nu ngarekam. Mun alus, hasil kuring. Mun goreng, salah HP-na.'],
        ['bulluk', 'Hayu! Saha nu jadi bentangna?'],
      ],
      kabar: [[.14, 'satpam', 'Deui, deui! Ti TSM nepi ka dieu, maneh keneh!'], [.42, 'opik', 'Babak kadua, euy! Sakeudeung deui!'], [.74, 'jp', 'Komunitas sabeulah geus balik. Urang mah tetep di dieu.']],
      tutup: [
        ['opik', 'Punten telat. Persib meunang, jadi urang datang bari bungah.'],
        ['auditor', 'Mun eleh kumaha, Mang?'],
        ['opik', 'Nya datang oge. Ngan ceurik heula.'],
        ['tyo', 'Hayu difoto, budak geus nundutan yeuh.'],
        ['faris', 'Urang di tengah, nya. Sangkan kabagi rata.'],
        ['hacker', 'Hiji, dua, tilu... ke heula, memorina pinuh.'],
        ['bulluk', 'Tong wacana wae. Cekrek!'],
      ] },
  ],
  terbuka(S, id) { return this.AWAL.includes(id) || S.cerita.buka.includes(id); },
  bisa(S, b) { const i = this.BAB.indexOf(b); return !!b.siap && (!i || S.cerita.tamat.includes(this.BAB[i - 1].id)); }, // bab dibuka berurutan
  asal(id) { return this.BAB.find(b => b.hadiah.includes(id)); },
  nomor(b) { return this.BAB.indexOf(b) + 1; },
};

/* Gerbang garis akhir dan teman yang menunggu. Dibuat sekali saat Story Mode pertama dimainkan, jadi pembukaan game tidak bertambah lama. */
const Finis = {
  g: null, teman: [], DEPAN: 22.5, // jarak teman dari garis
  tulisan() { const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const g = c.getContext('2d'); g.fillStyle = '#0f3d28'; g.fillRect(0, 0, 1024, 160); for (let i = 0; i < 52; i++) for (const [y, a] of [[0, 0], [20, 1], [120, 1], [140, 0]]) { g.fillStyle = (i + a) % 2 ? '#fff6cf' : '#17181c'; g.fillRect(i * 20, y, 20, 20); } g.font = '82px "Lilita One",Impact,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd21f'; g.fillText('GARIS AKHIR', 512, 84); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; },
  siap(scene, mat, bab, pemain) {
    if (!this.g) { this.g = new THREE.Group(); scene.add(this.g); const k = new Kit(), H = '#17452c', Y = '#ffd21f';
      for (const s of [-1, 1]) { k.cyl(s * 4.35, 2.9, 0, .17, .22, 5.8, H, { n: 12 }); for (const y of [.5, 1.6, 2.7]) k.cyl(s * 4.35, y, 0, .205, .215, .4, Y, { n: 12 }); k.cyl(s * 4.35, .12, 0, .5, .58, .24, H, { n: 14 }); k.ball(s * 4.35, 6, 0, .3, Y, { n: 14, m: 10 }); }
      k.box(0, 5.02, -.1, 8.9, 1.5, .12, H); for (const y of [4.2, 5.84]) k.box(0, y, 0, 8.9, .1, .3, Y);
      for (let i = 0; i < 15; i++) for (let j = 0; j < 3; j++) k.box((i - 7) * .5, .03, (j - 1) * .5, .5, .02, .5, (i + j) % 2 ? '#fff6cf' : '#17181c');
      const m = new THREE.Mesh(k.build(), mat), b = new THREE.Mesh(new THREE.PlaneGeometry(8.7, 1.4), bendMat(new THREE.MeshBasicMaterial({ map: this.tulisan() }))); b.position.set(0, 5.02, .02); this.g.add(m, b); Garis.pasang(m); }
    const kunci = bab.id + (bab.kawan ? pemain : ''); if (this.bab !== kunci) { this.bab = kunci; const Q = [...(bab.kawan || []).filter(id => id !== pemain).slice(0, 3)]; Q.splice(Q.length >> 1, 0, ...bab.hadiah); for (const t of this.teman) { t.g.traverse(o => o.geometry && o.geometry.dispose()); this.g.remove(t.g); }
      this.teman = Q.map((id, i) => { const P = new Pelari(mat, 1); P.pakai(TOKOH.find(t => t.id === id)); const s = i - (Q.length - 1) / 2; P.g.position.set(s * (Q.length > 3 ? 1.85 : 3.5) - (bab.id === 'kiara' ? .7 : 0), 0, -this.DEPAN); P.g.rotation.y = Math.PI - s * .5; this.g.add(P.g); return P; });
      if (bab.id === 'summa' && !this.anak) this.anak = [[0, -3.2], [1, 3.2]].map(([i, x]) => { const m = new THREE.Mesh(geoOf('dede', i % Jenis.dede.v.length), mat); Garis.pasang(m); m.position.set(x, 0, -this.DEPAN + .5); m.rotation.y = x < 0 ? .35 : -.35; this.g.add(m); return m; }); if (this.anak) this.anak.forEach(m => m.visible = bab.id === 'summa'); }
    this.g.traverse(o => { o.frustumCulled = false; }); this.g.visible = false;
  },
  lukis(r, T, dt, sampai) { if (!this.g) return; const lihat = r !== null && r < 128 && r > -40; this.g.visible = lihat; if (!lihat) return; this.g.position.z = -r; if (r < 75) this.teman.forEach((P, i) => { P.gerak(sampai > .5 ? 'jurus' : 'kuda', T * 2 + i, dt); }); if (this.anak) this.anak.forEach((m, i) => { m.position.y = Math.abs(Math.sin(T * (sampai ? 7 : 3) + i)) * (sampai ? .22 : .06); }); },
};

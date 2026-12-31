/* Papan skor online: mencatat awal lari, mengirim skor, mengambil 50 teratas per stage atau global. */
'use strict';
const Papan = {
  KEY: 'gaduns-pemain-1', nama: '', kunci: '', sesi: null,
  get aktif() { return !!(PAPAN.url && PAPAN.kunci); },
  init() { try { Object.assign(this, JSON.parse(localStorage.getItem(this.KEY)) || {}); } catch (e) { /* mulai baru */ } if (!this.kunci) { this.kunci = crypto.randomUUID ? crypto.randomUUID() : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)); this.simpan(); } },
  simpan() { try { localStorage.setItem(this.KEY, JSON.stringify({ nama: this.nama, kunci: this.kunci })); } catch (e) { /* nama tidak diingat */ } },
  async panggil(fn, isi) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    try { const r = await fetch(`${PAPAN.url}/rest/v1/rpc/${fn}`, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json', apikey: PAPAN.kunci }, body: JSON.stringify(isi) }); const j = await r.json(); if (!r.ok) throw new Error(j.message || r.status); return j; } finally { clearTimeout(t); }
  },
  tahun: () => new Date(Date.now() + 7 * 3600e3).getUTCFullYear(), // tahun menurut WIB; tiap 1 Januari papan di server mulai kosong lagi
  mulai() { this.awal = this.tahun(); this.sesi = this.aktif ? this.panggil('gaduns_mulai', { p_kunci: this.kunci }).catch(() => null) : null; },
  rapikan: n => n.replace(/[^A-Za-z0-9 ._-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14).trim(),
  async kirim(h) { const s = await this.sesi; if (!s) throw new Error('sesi'); const r = await this.panggil('gaduns_kirim_stage', { p_stage: h.stage, p_kunci: this.kunci, p_sesi: s, p_nama: this.nama, p_jagoan: h.jagoan, p_skor: h.skor, p_jarak: h.jarak, p_koin: h.koin, p_kali: h.kali }); return r[0]; },
  ambil(stage) { return stage === 'global' ? this.panggil('gaduns_papan', { p_kunci: this.kunci }) : this.panggil('gaduns_papan_stage', { p_kunci: this.kunci, p_stage: stage }); }, // global = skor terbaik dari stage mana pun
};

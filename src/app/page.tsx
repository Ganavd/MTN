"use client";

import { useState } from "react";

const events = [
  { slug: "nfp", title: "Non-Farm Payrolls", subtitle: "Pekerjaan di luar sektor pertanian AS", category: "Tenaga kerja", time: "Jadwal menunggu feed", impact: "TINGGI" },
  { slug: "cpi", title: "Consumer Price Index", subtitle: "Perubahan harga konsumen AS", category: "Inflasi", time: "Jadwal menunggu feed", impact: "TINGGI" },
  { slug: "ppi", title: "Producer Price Index", subtitle: "Harga yang diterima produsen AS", category: "Inflasi", time: "Jadwal menunggu feed", impact: "TINGGI" },
  { slug: "fomc", title: "FOMC Rate Decision", subtitle: "Keputusan suku bunga Federal Reserve", category: "Kebijakan Fed", time: "Jadwal menunggu feed", impact: "TINGGI" },
  { slug: "jobless-claims", title: "Initial Jobless Claims", subtitle: "Klaim awal tunjangan pengangguran", category: "Tenaga kerja", time: "Jadwal menunggu feed", impact: "SEDANG" },
  { slug: "ism-services", title: "ISM Services PMI", subtitle: "Aktivitas sektor jasa dan komponennya", category: "Aktivitas bisnis", time: "Jadwal menunggu feed", impact: "TINGGI" },
  { slug: "ism-manufacturing", title: "ISM Manufacturing PMI", subtitle: "Aktivitas sektor manufaktur dan komponennya", category: "Aktivitas bisnis", time: "Jadwal menunggu feed", impact: "TINGGI" }
];

const filters = ["Semua", "Tenaga kerja", "Inflasi", "Kebijakan Fed", "Aktivitas bisnis"];

export default function Home() {
  const [filter, setFilter] = useState("Semua");
  const [accountOpen, setAccountOpen] = useState(false);
  const visible = filter === "Semua" ? events : events.filter((event) => event.category === filter);

  return (
    <main className="site-shell">
      <header className="masthead">
        <a className="brand" href="/" aria-label="MTN beranda"><span className="brand-mark">MTN</span><span className="brand-name">MASTER THE NEWS</span></a>
        <div className="account-wrap">
          <button className="account-button" onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen} aria-label="Buka menu akun"><span className="account-avatar">A</span><span className="account-label">Akun</span><span className="chevron">⌄</span></button>
          {accountOpen && <div className="account-menu"><p className="menu-title">Akun MTN</p><p className="menu-note">Login dan sinkronisasi akun belum tersedia.</p><button disabled>Profil</button><button disabled>Pengaturan</button><button disabled>Tersimpan</button><a href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">Kontribusi open source ↗</a></div>}
        </div>
      </header>

      <section className="home-hero">
        <div className="eyebrow">RISET EKONOMI · PASAR · PEMBELAJARAN</div>
        <h1>Ikuti datanya.<br /><span>Pahami dampaknya.</span></h1>
        <p>MTN menghubungkan rilis ekonomi AS dengan ekspektasi kebijakan dan reaksi XAU/USD—dengan penjelasan yang bisa ditelusuri, bukan sinyal tanpa alasan.</p>
        <div className="hero-foot"><span>MASTER THE NEWS</span><span>DATA → KONTEKS → SKENARIO → REAKSI HARGA</span><span>BUKAN NASIHAT INVESTASI</span></div>
      </section>

      <section className="calendar-section">
        <div className="section-title-row"><div><div className="eyebrow">PANTAU RILIS</div><h2>Kalender ekonomi</h2><p className="section-lead">Pilih news untuk membaca definisi, data pendukung, dan metode evaluasi.</p></div><span className="feed-state"><i /> FEED BELUM TERHUBUNG</span></div>
        <div className="filter-bar" aria-label="Filter news">{filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="calendar-table">
          <div className="table-head"><span>WAKTU RILIS</span><span>BERITA EKONOMI</span><span>KATEGORI</span><span>DAMPAK</span></div>
          {visible.map((event) => <a className="news-row" href={`/${event.slug}`} key={event.slug}>
            <span className="release-time">{event.time}<small>Waktu lokal mengikuti feed</small></span>
            <span className="news-title"><strong>{event.title}</strong><small>{event.subtitle}</small></span>
            <span className="news-category">{event.category}</span><span className="impact-level">{event.impact}</span><span className="row-arrow">↗</span>
          </a>)}
        </div>
        <p className="feed-disclaimer">Jadwal, konsensus, previous, actual, dan view counter baru akan tampil setelah integrasi penyedia data. MTN tidak menampilkan angka contoh seolah-olah data live.</p>
      </section>

      <section className="method-strip"><div><span className="eyebrow">METODE MTN</span><h2>Setiap news punya rantai data sendiri.</h2></div><p>NFP memakai indikator pasar tenaga kerja. CPI memakai komponen harga konsumen dan tekanan biaya. FOMC merangkum inflasi, tenaga kerja, dan ekspektasi suku bunga. Rantai tidak disamaratakan antar-news.</p></section>

      <footer className="site-footer"><div className="footer-top"><a className="brand footer-brand" href="/"><span className="brand-mark">MTN</span><span className="brand-name">MASTER THE NEWS</span></a><p>Riset ekonomi dan reaksi pasar, terbuka untuk dipelajari.</p><div className="footer-links"><a href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">GitHub ↗</a><a href="" aria-label="Instagram (tautan belum tersedia)">Instagram —</a><a href="" aria-label="LinkedIn (tautan belum tersedia)">LinkedIn —</a></div></div><div className="footer-bottom"><span>© MTN · Developer: Bagus Argana</span><span>Proyek open source · Bukan nasihat finansial</span></div></footer>
    </main>
  );
}

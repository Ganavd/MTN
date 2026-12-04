"use client";

import { FormEvent, useMemo, useState } from "react";

type NewsEvent = {
  time: string;
  date: string;
  title: string;
  category: string;
  impact: "Tinggi" | "Sedang";
  forecast: string;
  previous: string;
  window: string;
  discussion: boolean;
};

type Comment = { name: string; text: string; time: string };

const events: NewsEvent[] = [
  { time: "20:30", date: "Jumat, 6 Jun", title: "Non-Farm Payrolls (NFP)", category: "Tenaga kerja", impact: "Tinggi", forecast: "—", previous: "—", window: "H-1", discussion: true },
  { time: "20:30", date: "Rabu, 11 Jun", title: "Consumer Price Index (CPI)", category: "Inflasi", impact: "Tinggi", forecast: "—", previous: "—", window: "Mendatang", discussion: false },
  { time: "20:30", date: "Kamis, 12 Jun", title: "Producer Price Index (PPI)", category: "Inflasi", impact: "Tinggi", forecast: "—", previous: "—", window: "Mendatang", discussion: false },
  { time: "02:00", date: "Kamis, 19 Jun", title: "FOMC Rate Decision", category: "Kebijakan Fed", impact: "Tinggi", forecast: "—", previous: "—", window: "Mendatang", discussion: false }
];

const initialComments: Comment[] = [
  { name: "Komunitas MTN", text: "Ruang diskusi pra-rilis. Bagikan skenario dan data yang mendukungnya—bukan kepastian arah.", time: "Catatan komunitas" },
  { name: "Panduan MTN", text: "Cek konsensus, previous, revisi, dan komponen employment ISM. Tunggu angka aktual sebelum menilai reaksi harga.", time: "Panduan" }
];

const candles = [
  { o: 68, c: 47, h: 38, l: 78 }, { o: 48, c: 61, h: 39, l: 72 }, { o: 60, c: 42, h: 34, l: 70 },
  { o: 43, c: 55, h: 35, l: 65 }, { o: 54, c: 31, h: 23, l: 66 }, { o: 32, c: 43, h: 24, l: 51 },
  { o: 44, c: 22, h: 17, l: 54 }, { o: 23, c: 35, h: 15, l: 41 }, { o: 34, c: 18, h: 12, l: 45 },
  { o: 19, c: 12, h: 7, l: 28 }
];

function CandleChart() {
  return (
    <div className="chart-wrap" role="img" aria-label="Ilustrasi sepuluh candle M1, bukan data harga aktual">
      <div className="chart-topline"><span>XAU/USD · M1</span><span className="chart-demo">ILUSTRASI</span></div>
      <div className="chart-area">
        {[0, 1, 2, 3].map((line) => <div className="grid-line" key={line} style={{ top: `${line * 33.333}%` }} />)}
        <div className="release-line"><span>Rilis</span></div>
        <div className="candles">{candles.map((candle, index) => {
          const top = Math.min(candle.o, candle.c);
          const height = Math.max(4, Math.abs(candle.o - candle.c));
          return <div className={`candle ${candle.c < candle.o ? "down" : "up"}`} key={index} style={{ left: `${5 + index * 9.5}%` }}>
            <i className="wick" style={{ top: `${candle.h}%`, height: `${candle.l - candle.h}%` }} />
            <i className="body" style={{ top: `${top}%`, height: `${height}%` }} />
          </div>;
        })}</div>
      </div>
      <div className="chart-axis"><span>20:25</span><span>20:30</span><span>20:35</span><span>20:40</span></div>
      <p className="chart-caption">Sketsa edukasi. Hubungkan feed harga untuk candle historis/real-time.</p>
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [selected, setSelected] = useState(0);
  const [comments, setComments] = useState<Record<number, Comment[]>>({ 0: initialComments });
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const filters = ["Semua", "Tenaga kerja", "Inflasi", "Kebijakan Fed"];
  const visibleEvents = useMemo(() => activeFilter === "Semua" ? events : events.filter((event) => event.category === activeFilter), [activeFilter]);
  const current = events[selected];
  const canDiscuss = current.discussion;
  const currentComments = comments[selected] ?? [];

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || text.length > 500) return;
    const next = [...currentComments, { name: "Anda", text, time: "Baru saja" }];
    setComments({ ...comments, [selected]: next });
    setDraft("");
    setNotice("Komentar ditambahkan di sesi browser ini. Backend komunitas belum dikonfigurasi.");
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="MTN beranda"><span className="wordmark-box">MTN</span><span className="wordmark-name">MASTER THE NEWS</span></a>
        <nav className="nav-links" aria-label="Navigasi utama"><a href="#calendar">Kalender</a><a href="#analysis">Analisis</a><a href="#discussion">Diskusi</a><a href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">Open source <span aria-hidden="true">↗</span></a></nav>
        <a className="github-link" href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">Lihat di GitHub ↗</a>
      </header>

      <section className="intro" id="top">
        <div className="eyebrow"><span className="eyebrow-line" /> RISET EKONOMI &amp; PASAR</div>
        <h1>Berita ekonomi,<br /><span>dibaca berantai.</span></h1>
        <p className="intro-copy">Hubungkan data ekonomi Amerika, ekspektasi kebijakan, dan reaksi XAU/USD. Pahami skenarionya—bukan sekadar tebak arah.</p>
        <div className="intro-meta"><span>INDEPENDEN</span><span className="meta-divider" /><span>OPEN SOURCE</span><span className="meta-divider" /><span>EDUKASI, BUKAN NASIHAT INVESTASI</span></div>
      </section>

      <section className="market-strip" aria-label="Ringkasan pasar"><div><span className="strip-label">INSTRUMEN</span><strong>XAU/USD</strong></div><div><span className="strip-label">PENDEKATAN</span><strong>Data → ekspektasi → harga</strong></div><div><span className="strip-label">STATUS DATA</span><strong><span className="status-square" /> Demo / belum terhubung</strong></div><div className="strip-note">Tidak ada feed harga atau kalender live yang diklaim aktif.</div></section>

      <div className="content-grid">
        <section className="panel calendar-panel" id="calendar">
          <div className="section-heading"><div><p className="section-kicker">PANTAU RILIS</p><h2>Kalender ekonomi</h2></div><span className="count-label">{visibleEvents.length} RILIS DEMO</span></div>
          <div className="filter-row" role="group" aria-label="Filter kalender">{filters.map((filter) => <button key={filter} className={`filter-button ${activeFilter === filter ? "selected" : ""}`} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
          <div className="event-list">{visibleEvents.map((event) => {
            const index = events.indexOf(event);
            return <button className={`event-row ${selected === index ? "active" : ""}`} key={event.title} onClick={() => { setSelected(index); setNotice(""); }}>
              <span className="event-time">{event.time}<small>{event.date}</small></span><span className="event-main"><strong>{event.title}</strong><small>{event.category} <span className="dot-separator">·</span> Dampak {event.impact.toLowerCase()}</small></span><span className="event-window">{event.window}</span>
            </button>;
          })}</div>
          <div className="calendar-footnote">Waktu dan jadwal di atas adalah konten contoh, bukan kalender aktual.</div>
        </section>

        <section className="panel analysis-panel" id="analysis">
          <div className="section-heading analysis-heading"><div><p className="section-kicker">RANTAI ANALISIS · CONTOH</p><h2>{current.title}</h2></div><span className="impact-tag">DAMPAK {current.impact.toUpperCase()}</span></div>
          <div className="release-summary"><span>{current.date} · {current.time} WIB</span><span className="forecast-label">FORECAST <b>{current.forecast}</b></span><span className="forecast-label">PREVIOUS <b>{current.previous}</b></span></div>
          <div className="chain"><div className="chain-item"><span className="chain-index">01</span><div><strong>Indikator pendukung</strong><p>ADP, komponen employment ISM, dan Jobless Claims menjadi petunjuk—bukan pengganti NFP.</p></div></div><div className="chain-connector" /><div className="chain-item"><span className="chain-index">02</span><div><strong>Rilis utama &amp; kejutan data</strong><p>Bandingkan actual dengan konsensus, previous, revisi, dan rincian laporan.</p></div></div><div className="chain-connector" /><div className="chain-item"><span className="chain-index">03</span><div><strong>USD, suku bunga &amp; emas</strong><p>Uji skenario terhadap ekspektasi Fed dan reaksi aktual XAU/USD. Korelasi tidak selalu tetap.</p></div></div></div>
          <div className="bias-card"><div><span className="bias-label">BIAS SAAT INI</span><strong>WAIT / DATA BELUM TERSEDIA</strong></div><p>Tidak membuat prediksi tanpa data aktual dan konsensus yang dapat diverifikasi.</p></div>
          <CandleChart />
        </section>

        <section className="panel reaction-panel">
          <div className="section-heading"><div><p className="section-kicker">SETELAH RILIS</p><h2>Ukur reaksi harga</h2></div><span className="count-label">M1 · 10 CANDLE</span></div>
          <div className="metric-grid"><div className="metric"><span>OPEN → HIGH</span><strong>—</strong><small>jarak harga</small></div><div className="metric"><span>OPEN → LOW</span><strong>—</strong><small>jarak harga</small></div><div className="metric"><span>BODY / WICK</span><strong>—</strong><small>close &amp; ekor</small></div><div className="metric"><span>SPIKE BALIK</span><strong>Belum dinilai</strong><small>butuh feed M1</small></div></div>
          <div className="reaction-note"><strong>Cara evaluasi</strong><p>Catat arah dan jarak open ke high/low; ukur retracement dari ekstrem, posisi close, lalu apakah momentum berlanjut hingga candle ke-10.</p></div>
          <p className="unit-note">XAU/USD dilaporkan dalam perubahan harga langsung (contoh: $2.50). “Pip” bergantung pada digit dan spesifikasi broker.</p>
        </section>

        <section className="panel discussion-panel" id="discussion">
          <div className="section-heading"><div><p className="section-kicker">RUANG KOMUNITAS</p><h2>Diskusi pra-rilis</h2></div><span className={`discussion-state ${canDiscuss ? "open" : "closed"}`}>{canDiscuss ? "DIBUKA H-1 · DEMO" : "KOMENTAR NONAKTIF"}</span></div>
          <p className="discussion-description">Bahas skenario, metodologi, dan data pendukung. Hormati perbedaan; tidak ada tombol like atau klaim sinyal pasti.</p>
          {canDiscuss ? <><div className="comment-list">{currentComments.map((comment, index) => <article className="comment" key={`${comment.name}-${index}`}><div className="comment-meta"><strong>{comment.name}</strong><span>{comment.time}</span></div><p>{comment.text}</p></article>)}</div><form className="comment-form" onSubmit={submitComment}><label htmlFor="comment">Komentar pra-rilis</label><textarea id="comment" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={500} placeholder="Tulis skenario dan data pendukung (maks. 500 karakter)…" required /><div className="form-footer"><span>{draft.length}/500 · hanya tersimpan di browser ini</span><button type="submit" disabled={!draft.trim()}>Kirim komentar</button></div></form>{notice && <p className="notice" role="status">{notice}</p>}</> : <div className="discussion-locked"><strong>Diskusi belum dibuka</strong><p>Sesuai konsep MTN, komentar hanya tersedia pada periode H-1 menjelang rilis. Tidak ada diskusi pada news lain di demo ini.</p></div>}
          <p className="community-note">Demo UI: komentar belum dipublikasikan ke pengguna lain. Moderasi, penyimpanan aman, dan pengaturan waktu memerlukan backend.</p>
        </section>
      </div>
      <footer className="footer"><a className="footer-brand" href="#top">MTN <span>MASTER THE NEWS</span></a><p>Proyek open source · Developer: Bagus Argana</p><a href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">Kode sumber ↗</a><small>Informasi dan ilustrasi untuk edukasi. Bukan nasihat finansial. Data demo bukan data pasar aktual.</small></footer>
    </main>
  );
}

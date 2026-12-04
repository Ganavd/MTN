"use client";

import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

type SupportingData = { name: string; why: string; frequency: string };
type NewsInfo = { title: string; short: string; category: string; what: string; importance: string; chain: SupportingData[]; conclusion: string };

const news: Record<string, NewsInfo> = {
  nfp: {
    title: "Non-Farm Payrolls (NFP)", short: "Perubahan jumlah pekerjaan di AS, tidak termasuk sektor pertanian dan beberapa kelompok lain.", category: "TENAGA KERJA",
    what: "Laporan Employment Situation dari BLS memuat perubahan payrolls, tingkat pengangguran, partisipasi tenaga kerja, jam kerja, upah rata-rata, dan revisi bulan sebelumnya. NFP bukan satu angka tunggal: komponen dan revisi dapat mengubah pembacaan pasar.",
    importance: "Pasar menilai apakah pertumbuhan pekerjaan dan upah mengubah prospek ekonomi serta kebijakan Federal Reserve. Kejutan payrolls yang kuat dapat mendukung USD dalam sebagian kondisi, tetapi reaksi XAU/USD juga dipengaruhi ekspektasi yang sudah tercermin di harga, upah, pengangguran, imbal hasil, dan posisi pasar.",
    chain: [
      { name: "ADP Employment Change", why: "Mengestimasi perubahan pekerjaan payroll swasta berdasarkan metodologi ADP. Berguna sebagai petunjuk, tetapi sampel, cakupan, dan metode berbeda dari survei BLS sehingga tidak dapat diterjemahkan satu-banding-satu menjadi NFP.", frequency: "Bulanan · ADP" },
      { name: "ISM Manufacturing — Employment", why: "Indeks difusi yang menggambarkan apakah perusahaan manufaktur melaporkan kenaikan atau penurunan tenaga kerja. Sektor manufaktur hanya bagian dari pasar kerja AS; baca subindeks employment, bukan PMI utama saja.", frequency: "Bulanan · ISM" },
      { name: "ISM Services — Employment", why: "Petunjuk kondisi perekrutan di sektor jasa yang jauh lebih luas. Subindeks ini bukan hitungan payrolls; arah dan jaraknya dari 50 memberi konteks aktivitas yang dilaporkan responden.", frequency: "Bulanan · ISM" },
      { name: "Initial & Continuing Jobless Claims", why: "Klaim awal menangkap arus baru pengajuan tunjangan, sedangkan klaim berkelanjutan memberi konteks orang yang masih menerima tunjangan. Tren beberapa pekan lebih informatif daripada satu rilis yang volatil.", frequency: "Mingguan · Department of Labor" },
      { name: "Challenger job cuts", why: "Pengumuman rencana pemutusan kerja yang dilaporkan perusahaan. Ini bukan ukuran pengangguran resmi atau payrolls; dipakai sebagai konteks tambahan dengan keterbatasan cakupan.", frequency: "Bulanan · Challenger" },
      { name: "JOLTS & survei rumah tangga BLS", why: "Lowongan, perekrutan, pemutusan kerja dan survei rumah tangga membantu melihat ketat-longgarnya pasar kerja dari sudut berbeda. NFP berasal dari survei establishment; unemployment rate dari survei rumah tangga.", frequency: "Bulanan · BLS" },
      { name: "Upah rata-rata, jam kerja & revisi", why: "Upah dan jam kerja memberi konteks pendapatan serta tekanan biaya tenaga kerja. Revisi dua bulan sebelumnya dapat mengubah gambaran tren payrolls meski headline bulan ini kuat.", frequency: "Rilis bersamaan · BLS" }
    ],
    conclusion: "Rantai NFP menguji apakah sinyal ADP, dua subindeks ISM employment, klaim pengangguran, JOLTS, dan data BLS konsisten atau saling bertentangan. Laporan aktual—termasuk upah, pengangguran, jam kerja, dan revisi—menjadi bukti utama. Baru sesudah itu MTN membandingkan kejutan data dengan reaksi USD, imbal hasil, dan XAU/USD. Tidak ada indikator pendukung yang menjamin NFP naik atau gold turun."
  },
  cpi: {
    title: "Consumer Price Index (CPI)", short: "Mengukur perubahan harga barang dan jasa yang dibayar konsumen perkotaan di AS.", category: "INFLASI",
    what: "CPI diterbitkan BLS. Headline mencakup keranjang barang dan jasa; core CPI tidak memasukkan makanan dan energi. Pembacaan bulanan, tahunan, komponen, bobot, dan efek basis perlu dibedakan. Angka tahunan bisa turun sementara laju bulanan atau kategori tertentu masih kuat.",
    importance: "CPI memengaruhi penilaian pasar terhadap inflasi dan kemungkinan jalur suku bunga Fed. Reaksi tidak otomatis mengikuti headline: komposisi, core, shelter, jasa, revisi metodologi, ekspektasi sebelum rilis, serta imbal hasil riil dapat mengubah respons USD dan emas.",
    chain: [
      { name: "CPI shelter, rent & owners’ equivalent rent", why: "Shelter memiliki bobot besar dan bergerak dengan jeda. Tren sewa pasar baru dapat memberi konteks, tetapi tidak langsung menjadi pengganti komponen shelter resmi CPI.", frequency: "Bulanan · BLS CPI" },
      { name: "Energi, bensin & USOIL", why: "Harga bensin dan energi dapat memengaruhi headline CPI secara langsung. Harga minyak mentah adalah input/petunjuk pasar, bukan proksi pasti harga bensin eceran atau keseluruhan CPI.", frequency: "Harga pasar + rilis bulanan" },
      { name: "PPI & biaya input", why: "PPI mengukur harga yang diterima produsen. Sebagian biaya dapat diteruskan ke konsumen, sebagian diserap margin atau berubah arah; PPI bukan ramalan langsung CPI.", frequency: "Bulanan · BLS PPI" },
      { name: "Upah & biaya jasa", why: "Upah, employment cost, dan indikator jasa memberi konteks tekanan biaya domestik. Hubungannya dengan CPI bervariasi menurut produktivitas, margin, dan kategori harga.", frequency: "Bulanan / kuartalan" },
      { name: "Import prices & kurs USD", why: "Harga impor dan perubahan nilai dolar dapat memengaruhi biaya sebagian barang impor. Dampaknya bergantung pada kontrak, sumber barang, serta waktu transmisi.", frequency: "Bulanan · BLS" },
      { name: "PCE & ekspektasi inflasi", why: "PCE adalah ukuran inflasi yang juga diperhatikan Fed, tetapi keranjang dan bobotnya berbeda dari CPI. Ekspektasi inflasi membantu memahami konteks kebijakan, bukan memastikan CPI berikutnya.", frequency: "Bulanan · BEA / survei" }
    ],
    conclusion: "Untuk CPI, MTN mengurai headline dan core bulanan/tahunan, shelter, energi, jasa, serta kategori utama. PPI, minyak, upah, harga impor, dan ekspektasi memberi konteks hulu—bukan pengganti CPI. Setelah actual keluar, kejutan dan komposisi dibandingkan dengan ekspektasi pasar, imbal hasil, USD, dan reaksi XAU/USD."
  },
  ppi: {
    title: "Producer Price Index (PPI)", short: "Mengukur perubahan harga yang diterima produsen domestik untuk barang dan jasa.", category: "INFLASI",
    what: "PPI BLS mencakup harga jual produsen dan beberapa tahap permintaan. PPI final demand, core measures, barang, jasa, serta revisi perlu dibedakan. PPI bukan biaya konsumen secara langsung dan tidak selalu diteruskan ke harga ritel.",
    importance: "PPI dapat memberi konteks tekanan biaya dan margin di sepanjang rantai produksi. Sebagian komponennya berkaitan dengan ukuran harga yang masuk ke PCE, tetapi dampak ke CPI maupun keputusan Fed tidak mekanis.",
    chain: [
      { name: "Komoditas & harga energi", why: "Minyak, gas, logam, dan bahan baku dapat memengaruhi input produsen. Kontrak dan lindung nilai membuat transmisi berbeda waktu dan besarnya.", frequency: "Pasar harian · data bulanan" },
      { name: "ISM Prices Paid", why: "Survei harga yang dibayar perusahaan memberi sinyal tekanan input pada sektor manufaktur/jasa. Indeks survei bukan ukuran harga jual aktual PPI.", frequency: "Bulanan · ISM" },
      { name: "Import prices & supply chain", why: "Harga impor dan biaya pengiriman dapat membantu memahami input, tetapi cakupan serta waktu rilis berbeda dari PPI.", frequency: "Bulanan · BLS" },
      { name: "Margin, jasa & komponen PPI", why: "Komposisi jasa dan margin perdagangan dapat menggerakkan final demand. Analisis subkomponen lebih informatif daripada menyamakan headline dengan inflasi konsumen.", frequency: "Bulanan · BLS PPI" },
      { name: "CPI/PCE setelahnya", why: "Sebagian kategori PPI berkaitan dengan komponen ukuran inflasi lain, namun bobot, cakupan, dan metodologinya berbeda. Periksa pemetaan komponen yang benar.", frequency: "Bulanan · BLS / BEA" }
    ],
    conclusion: "Rantai PPI memeriksa komoditas, energi, harga impor, survei harga ISM, serta rincian barang dan jasa PPI. Hasilnya menunjukkan konteks biaya produsen; penerusan ke CPI/PCE bergantung pada kategori, margin, dan jeda. Reaksi pasar dinilai setelah actual dan rincian tersedia."
  },
  fomc: {
    title: "FOMC Rate Decision", short: "Keputusan kebijakan moneter Federal Reserve, termasuk target federal funds rate.", category: "KEBIJAKAN FED",
    what: "FOMC menetapkan sikap kebijakan moneter. Selain keputusan suku bunga, pasar membaca pernyataan, proyeksi ekonomi (saat diterbitkan), konferensi pers, dan perbedaan pandangan anggota. Keputusan yang sesuai konsensus pun dapat menggerakkan pasar melalui perubahan nada atau panduan.",
    importance: "Suku bunga dan panduan Fed memengaruhi ekspektasi imbal hasil, dolar, kondisi keuangan, dan opportunity cost memegang emas. Reaksi XAU/USD bergantung pada apa yang sudah dihargakan pasar serta perubahan ekspektasi setelah komunikasi Fed.",
    chain: [
      { name: "Inflasi: CPI, PCE & ekspektasi", why: "Tren inflasi aktual dan ekspektasi membantu menilai kemajuan menuju sasaran Fed. Satu rilis saja tidak menentukan keputusan.", frequency: "Bulanan · BLS / BEA" },
      { name: "Tenaga kerja: NFP, upah & pengangguran", why: "Laporan pasar kerja memberi gambaran mandat ketenagakerjaan Fed. Komponen dan revisi perlu dibaca, bukan headline payrolls saja.", frequency: "Bulanan · BLS" },
      { name: "Fed funds futures & OIS", why: "Harga kontrak pasar merangkum ekspektasi suku bunga, bukan janji atau probabilitas resmi. Interpretasi perlu timestamp dan instrumen yang jelas.", frequency: "Pasar · real-time/harian" },
      { name: "Pernyataan, minutes & pidato Fed", why: "Pilihan kata, keseimbangan risiko, dan perbedaan pandangan memberi petunjuk fungsi reaksi kebijakan. Nada tidak dapat diringkas hanya sebagai hawkish/dovish tanpa konteks.", frequency: "Setiap pertemuan / terjadwal" },
      { name: "Treasury yields, real yields & USD", why: "Perubahan imbal hasil nominal/riil dan dolar membantu mengukur transmisi ekspektasi kebijakan ke pasar. Korelasi dapat berubah dan tidak membuktikan sebab tunggal.", frequency: "Pasar · real-time" },
      { name: "Kondisi global & risiko", why: "Pertumbuhan global, likuiditas, dan permintaan aset aman dapat memengaruhi emas serta dolar terpisah dari keputusan Fed.", frequency: "Pemantauan berkelanjutan" }
    ],
    conclusion: "Rantai FOMC merangkum bukti inflasi dan tenaga kerja, ekspektasi suku bunga sebelum rapat, komunikasi Fed, lalu perubahan imbal hasil, dolar, dan XAU/USD. Kunci analisis adalah selisih antara keputusan/panduan dan yang telah dihargakan pasar."
  },
  "jobless-claims": {
    title: "Initial Jobless Claims", short: "Jumlah pengajuan baru tunjangan pengangguran di AS dalam satu pekan.", category: "TENAGA KERJA",
    what: "Data mingguan Department of Labor merupakan indikator frekuensi tinggi tentang arus pemutusan kerja, tetapi dapat bergejolak karena musim, hari libur, dan revisi.", importance: "Klaim yang rendah dapat konsisten dengan pasar kerja yang tangguh, tetapi harus dibaca bersama klaim berkelanjutan, payrolls, dan konteks musiman.",
    chain: [{ name: "Continuing Claims", why: "Memberi konteks jumlah penerima tunjangan yang berlanjut dan potensi kesulitan mendapat pekerjaan baru.", frequency: "Mingguan" }, { name: "NFP & unemployment", why: "Pembanding bulanan dari survei BLS dengan cakupan dan metodologi berbeda.", frequency: "Bulanan" }, { name: "Seasonal adjustment & revisions", why: "Penyesuaian musiman dan revisi dapat mengubah makna satu angka mingguan.", frequency: "Setiap rilis" }],
    conclusion: "Gunakan tren klaim beberapa pekan, continuing claims, faktor musiman, dan pembanding BLS. Jangan menyimpulkan arah NFP atau XAU/USD dari satu angka klaim saja."
  },
  "ism-services": {
    title: "ISM Services PMI", short: "Survei aktivitas bisnis sektor jasa AS, termasuk komponen employment dan prices.", category: "AKTIVITAS BISNIS",
    what: "ISM Services PMI merupakan survei difusi. Angka di atas 50 umumnya menunjukkan ekspansi yang dilaporkan responden dibanding bulan sebelumnya; bukan persentase pertumbuhan output.", importance: "Aktivitas jasa penting untuk ekonomi AS. Pasar juga memperhatikan subindeks employment, business activity, new orders, dan prices paid secara terpisah.",
    chain: [{ name: "Employment subindex", why: "Mencerminkan laporan perusahaan jasa tentang tenaga kerja; tidak sama dengan payroll count.", frequency: "Bulanan" }, { name: "Prices Paid & CPI/PPI", why: "Petunjuk tekanan biaya dalam survei, bukan indeks harga konsumen atau produsen resmi.", frequency: "Bulanan" }, { name: "NFP, ADP & jobless claims", why: "Pembanding dari sumber lain untuk menguji apakah survei konsisten dengan data tenaga kerja.", frequency: "Mingguan / bulanan" }],
    conclusion: "Baca headline bersama employment, new orders, dan prices paid. Survei membantu membangun konteks aktivitas jasa; validasi dengan data resmi dan jangan samakan indeks difusi dengan pertumbuhan ekonomi aktual."
  },
  "ism-manufacturing": {
    title: "ISM Manufacturing PMI", short: "Survei kondisi manufaktur AS beserta pesanan, produksi, pekerjaan, dan harga input.", category: "AKTIVITAS BISNIS",
    what: "Indeks difusi ISM Manufacturing membandingkan laporan responden dengan bulan sebelumnya. PMI di atas atau di bawah 50 menunjukkan arah umum laporan, bukan ukuran langsung output atau pekerjaan nasional.", importance: "Manufaktur memberi konteks siklus industri dan rantai pasok. Bobotnya hanya sebagian dari ekonomi AS sehingga satu subindeks employment tidak dapat menentukan NFP.",
    chain: [{ name: "Employment subindex", why: "Membaca arah laporan perekrutan/manpower manufaktur, bukan jumlah pekerjaan bersih.", frequency: "Bulanan" }, { name: "New Orders & Production", why: "Memberi konteks permintaan dan aktivitas yang dapat mendahului perubahan jam kerja atau tenaga kerja.", frequency: "Bulanan" }, { name: "Prices Paid & supplier deliveries", why: "Petunjuk biaya input dan kondisi pasokan, bukan pengganti PPI/CPI.", frequency: "Bulanan" }, { name: "ISM Services & data BLS", why: "Melengkapi gambaran sektor jasa dan memvalidasi survei dengan payrolls serta data resmi.", frequency: "Bulanan" }],
    conclusion: "Gunakan employment, new orders, production, dan prices paid sebagai sub-sinyal dengan keterbatasan survei. Kombinasikan dengan sektor jasa dan data BLS; tidak ada hubungan satu-banding-satu ke NFP atau gold."
  }
};

function ScenarioChart({ direction }: { direction: "BUY" | "SELL" }) {
  const bars = useMemo(() => {
    const bases = [
      [76, 69, 82, 63], [68, 74, 61, 80], [73, 62, 57, 78], [62, 66, 54, 72],
      [65, 53, 47, 70], [52, 59, 49, 66], [58, 44, 38, 63], [44, 51, 41, 58], [50, 37, 31, 56]
    ];
    const tenth = direction === "BUY" ? [38, 7, 2, 45] : [38, 70, 32, 80];
    return [...bases, tenth];
  }, [direction]);
  return <div className="chart-frame">
    <div className="chart-toolbar"><div><strong>XAUUSD</strong><span> · 1m</span><span className="chart-exchange">SCHEMATIC / NOT LIVE</span></div><div className="chart-controls"><button className={direction === "BUY" ? "active buy" : ""} onClick={() => {}}>BUY SCENARIO</button><button className={direction === "SELL" ? "active sell" : ""} onClick={() => {}}>SELL SCENARIO</button></div></div>
    <div className="scenario-switch"><button className={direction === "BUY" ? "active buy" : ""} onClick={() => window.dispatchEvent(new CustomEvent("mtn-direction", { detail: "BUY" }))}>BUY</button><button className={direction === "SELL" ? "active sell" : ""} onClick={() => window.dispatchEvent(new CustomEvent("mtn-direction", { detail: "SELL" }))}>SELL</button><span>Ganti skenario ilustrasi</span></div>
    <div className="chart-plot" role="img" aria-label={`Sketsa edukasi TradingView-style, candle kesepuluh bergerak kuat ke arah ${direction}`}>
      {[0, 1, 2, 3, 4].map((line) => <div key={line} className="chart-grid" style={{ top: `${line * 25}%` }} />)}
      <div className="release-marker"><span>NEWS</span></div>
      <div className="scenario-bars">{bars.map(([open, close, high, low], index) => {
        const up = close < open;
        const top = Math.min(open, close);
        const body = Math.max(2.4, Math.abs(open - close));
        return <div className={`scenario-candle ${up ? "bull" : "bear"} ${index === 9 ? "decisive" : ""}`} key={index} style={{ left: `${5 + index * 9.35}%` }}>
          <i className="scenario-wick" style={{ top: `${high}%`, height: `${low - high}%` }} /><i className="scenario-body" style={{ top: `${top}%`, height: `${body}%` }} />
        </div>;
      })}</div>
      <div className="chart-value-axis"><span>HIGH</span><span>PRICE</span><span>LOW</span></div>
    </div>
    <div className="chart-times"><span>M1 · 1—9</span><span>10 · DECISIVE SCENARIO</span></div>
    <p className="chart-disclaimer">Ilustrasi skenario: 9 candle awal bervariasi, candle ke-10 menunjukkan gerak kuat sesuai pilihan. Bukan candle historis, live, atau prediksi MTN.</p>
  </div>;
}

export default function NewsDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = String(params.slug ?? "").toLowerCase();
  const item = news[slug];
  const [direction, setDirection] = useState<"BUY" | "SELL">("BUY");
  const [open, setOpen] = useState<number | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useMemo(() => {
    const handler = (event: Event) => setDirection((event as CustomEvent<"BUY" | "SELL">).detail);
    window.addEventListener("mtn-direction", handler);
    return () => window.removeEventListener("mtn-direction", handler);
  }, []);

  if (!item) return <main className="site-shell"><header className="masthead"><a className="brand" href="/"><span className="brand-mark">MTN</span><span className="brand-name">MASTER THE NEWS</span></a></header><section className="not-found"><p className="eyebrow">HALAMAN TIDAK DITEMUKAN</p><h1>News ini belum tersedia.</h1><a className="back-link" href="/">← Kembali ke kalender</a></section></main>;

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  };

  return <main className="site-shell detail-shell">
    <header className="masthead"><a className="brand" href="/" aria-label="MTN beranda"><span className="brand-mark">MTN</span><span className="brand-name">MASTER THE NEWS</span></a><div className="account-wrap"><button className="account-button" onClick={() => setAccountOpen(!accountOpen)} aria-expanded={accountOpen} aria-label="Buka menu akun"><span className="account-avatar">A</span><span className="account-label">Akun</span><span className="chevron">⌄</span></button>{accountOpen && <div className="account-menu"><p className="menu-title">Akun MTN</p><p className="menu-note">Login dan sinkronisasi belum tersedia.</p><button disabled>Profil</button><button disabled>Pengaturan</button><button disabled>Tersimpan</button></div>}</div></header>
    <div className="breadcrumb"><a href="/">Kalender</a><span>/</span><span>{item.title}</span></div>
    <div className="detail-topline"><a className="back-link" href="/">← Kembali</a><span className="page-stats">VIEWS — <span>/</span> TRENDING —</span></div>
    <article>
      <header className="article-header"><div className="eyebrow">{item.category} <span className="eyebrow-separator">/</span> XAU/USD RESEARCH</div><h1>{item.title}</h1><p className="article-deck">{item.short}</p><div className="event-alert"><div className="alert-mark">!</div><div><strong>Jadwal rilis belum tersambung</strong><p>Waktu rilis, zona waktu, dan status actual akan ditampilkan setelah feed kalender terverifikasi terpasang.</p></div><span className="alert-time">— WIB</span></div></header>
      <section className="data-snapshot"><div className="snapshot-heading"><div><span className="eyebrow">DATA RILIS</span><h2>Angka yang dipantau</h2></div><span className="data-tag">BELUM ADA FEED LIVE</span></div><div className="snapshot-grid"><div><span>PREVIOUS</span><strong>—</strong><small>angka rilis sebelumnya</small></div><div><span>FORECAST / CONSENSUS</span><strong>—</strong><small>konsensus pasar terverifikasi</small></div><div><span>ACTUAL</span><strong>—</strong><small>diisi saat rilis resmi</small></div><div><span>REVISI</span><strong>—</strong><small>perubahan data sebelumnya</small></div></div><p className="snapshot-note">Tidak ada angka rekaan. Nilai dan timestamp perlu berasal dari penyedia kalender yang berizin.</p></section>
      <div className="article-grid"><div className="article-main">
        <section className="prose-section"><span className="section-number">01 / PENGERTIAN</span><h2>{item.title} itu mengukur apa?</h2><p>{item.what}</p><h3>Mengapa pasar memperhatikan?</h3><p>{item.importance}</p></section>
        <section className="chain-section"><div className="chain-heading"><div><span className="section-number">02 / RANTAI DATA</span><h2>Data pendukung khusus {item.title}</h2></div><span className="lock-tag">RANTAI LENGKAP DIBUKA H-1*</span></div><p className="chain-intro">Setiap indikator punya fungsi dan keterbatasan. Saat jadwal rilis dan feed tersedia, MTN akan menampilkan previous, forecast, actual, tanggal, kejutan data, dan penjelasan hubungan untuk tiap indikator.</p>
          <div className="support-list">{item.chain.map((source, index) => <div className="support-item" key={source.name}><button className="support-toggle" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span className="support-count">{String(index + 1).padStart(2, "0")}</span><span className="support-title"><strong>{source.name}</strong><small>{source.frequency}</small></span><span className="support-plus">{open === index ? "−" : "+"}</span></button>{open === index && <div className="support-detail"><p>{source.why}</p><div className="indicator-snapshot"><span>PREVIOUS <b>—</b></span><span>FORECAST <b>—</b></span><span>ACTUAL <b>—</b></span><span>RILIS <b>Menunggu feed</b></span></div><small>Data historis dan tanggal rilis akan muncul setelah sumber data berlisensi terintegrasi.</small></div>}</div>)}</div>
          <p className="lock-explainer">*Pembukaan H-1 otomatis membutuhkan jadwal resmi yang tervalidasi. Penjelasan konsep tetap terbuka; angka dan sinyal tidak dibuat sebelum sumber data terhubung.</p>
        </section>
        <section className="conclusion-card"><span className="section-number">03 / KESIMPULAN BERANTAI</span><h2>Apa yang bisa disimpulkan?</h2><p>{item.conclusion}</p><div className="current-bias"><span>BIAS MTN</span><strong>MENUNGGU DATA TERVALIDASI</strong><small>Tidak ada rekomendasi BUY/SELL tanpa data dan pengujian.</small></div></section>
      </div><aside className="article-aside"><div className="aside-sticky"><div className="eyebrow">REAKSI HARGA</div><h2>Preview candle M1</h2><p className="aside-intro">Skenario ilustrasi candle rilis sampai candle ke-10.</p><ScenarioChart direction={direction} /><div className="aside-method"><strong>Yang akan diukur dari feed nyata</strong><p>Open ke high/low, body, wick, retracement sesudah spike, posisi close, dan kelanjutan sampai candle ke-10. Hasil ditampilkan sebagai perubahan harga; spesifikasi pip bergantung broker.</p></div></div></aside></div>
      <section className="article-actions"><div className="action-stats"><span>SUKA <b>—</b></span><span>KOMENTAR <b>—</b></span><span>DILIHAT <b>—</b></span></div><div className="action-buttons"><button disabled title="Login belum tersedia">♡ Suka</button><button disabled title="Login belum tersedia">＋ Simpan</button><button onClick={share}>{copied ? "Tautan disalin" : "↗ Bagikan"}</button></div></section>
      <section className="community-section"><div className="community-header"><div><span className="section-number">DISKUSI KOMUNITAS</span><h2>Diskusikan data dan skenario</h2><p>Komentar dibuka H-1 setelah jadwal rilis terverifikasi. Balasan, pin, moderasi, dan hitungan komentar memerlukan akun serta backend komunitas.</p></div><span className="discussion-count">— komentar</span></div><div className="discussion-placeholder"><strong>Diskusi belum aktif</strong><p>MTN belum terhubung ke layanan akun dan penyimpanan bersama. Kolom ini tidak menyimpan atau mempublikasikan komentar secara palsu.</p><textarea disabled placeholder="Komentar akan tersedia setelah login dan layanan diskusi diluncurkan." /><button disabled>Kirim komentar</button></div></section>
    </article>
    <footer className="site-footer"><div className="footer-top"><a className="brand footer-brand" href="/"><span className="brand-mark">MTN</span><span className="brand-name">MASTER THE NEWS</span></a><p>Data ke data · ekonomi ke ekonomi · harga ke harga.</p><div className="footer-links"><a href="https://github.com/Ganavd/MTN" target="_blank" rel="noreferrer">GitHub ↗</a><a href="" aria-label="Instagram (tautan belum tersedia)">Instagram —</a><a href="" aria-label="LinkedIn (tautan belum tersedia)">LinkedIn —</a></div></div><div className="footer-bottom"><span>© MTN · Developer: Bagus Argana</span><span>Proyek open source · Bukan nasihat finansial</span></div></footer>
  </main>;
}

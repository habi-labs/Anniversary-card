import { useEffect, useRef, useState } from 'react';

const ANNIVERSARY_START = new Date(2022, 11, 26); // 26 Desember 2022

function getAnniversaryStats(now = new Date()) {
  const start = ANNIVERSARY_START;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let years = today.getFullYear() - start.getFullYear();
  let months = today.getMonth() - start.getMonth();
  let days = today.getDate() - start.getDate();

  if (days < 0) {
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = Math.max(0, Math.floor((today - start) / 86400000));
  const totalMonths = Math.max(0, years * 12 + months);

  return { years: Math.max(0, years), months, days, totalMonths, totalDays };
}

const MEMORIES = [
  {
    src: '/photos/IMG20260823093456.jpg',
    title: 'Tepi Sungai',
    caption: 'Di bawah teduh pepohonan Pikaco dan gemericik air, genggamanmu menjadi tempat paling sunyi untuk pulang.',
  },
  {
    src: '/photos/IMG20260823100706.jpg',
    title: 'Ngedate Santai',
    caption: 'Waktu seolah melambat di antara aliran sungai, sepiring kecil tawa, dan percakapan yang tak ingin usai.',
  },
  {
    src: '/photos/IMG20260823162229.jpg',
    title: 'Selfie Pecel Lele',
    caption: 'Di warung pecel lele yang sederhana, hadirmu tetap menjadi perayaan paling hangat di ujung hari.',
  },
  {
    src: '/photos/IMG20260823162358 - Copy.jpg',
    title: 'Momen Gemas',
    caption: 'Ada rona bahagia yang tak pernah selesai kutulis, setiap kali senyummu singgah di ingatan.',
  },
  {
    src: '/photos/IMG20260824093403 - Copy.jpg',
    title: 'Memotongkan Kukumu',
    caption: 'Memotongkan kukumu pelan-pelan—cara kecilku berkata bahwa aku ingin selalu menjagamu, bahkan dari hal paling remeh.',
  },
  {
    src: '/photos/IMG20260824095038_01.jpg',
    title: 'Di Eskalator',
    caption: 'Ke mana pun anak tangga membawa kita melangkah, lenganku selalu punya ruang untuk kamu genggam.',
  },
  {
    src: '/photos/IMG20260824095433.jpg',
    title: 'Cermin Kecil',
    caption: 'Sebuah cermin mungil pun cukup luas untuk memantulkan dua hati yang saling memilih.',
  },
  {
    src: '/photos/IMG20260824100141 - Copy (3).jpg',
    title: 'Coba Cincin',
    caption: 'Sebuah lingkar kecil di jemari yang diam-diam kami titipkan doa baik untuk masa depan.',
  },
  {
    src: '/photos/IMG20260824114536.jpg',
    title: 'Pose Spider-Man',
    caption: 'Di antara riuh kota dan layar lebar, tingkah jenakamu selalu menjadi hal paling manis yang kusimpan.',
  },
  {
    src: '/photos/cinema.jpg',
    title: 'Nonton Bareng',
    caption: 'Bukan tentang seberapa megah ceritanya, melainkan tentang duduk berdampingan hingga lampu bioskop kembali menyala.',
  },
  {
    src: '/photos/mirror.jpg',
    title: 'Mirror Selfie',
    caption: 'Potret singkat di sela langkah, yang kelak akan selalu kucari ketika rindu datang tanpa permisi.',
  },
];

export default function App() {
  const audioRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [hugs, setHugs] = useState(0);
  const [heartRain, setHeartRain] = useState([]);
  const stats = getAnniversaryStats();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page, opened]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleOpen = () => {
    setOpened(true);
    startMusic();
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

  const goToMemories = () => {
    setPage('memories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerHeartRain = () => {
    setHugs((c) => c + 1);
    const batchId = Date.now();
    const drops = Array.from({ length: 24 }, (_, i) => ({
      id: `${batchId}-${i}`,
      left: `${3 + Math.random() * 92}%`,
      size: 14 + Math.floor(Math.random() * 14),
      duration: 1.9 + Math.random() * 1.3,
      delay: Math.random() * 0.45,
      drift: Math.round((Math.random() - 0.5) * 36),
    }));
    setHeartRain((prev) => [...prev, ...drops]);
    setTimeout(() => {
      setHeartRain((prev) => prev.filter((d) => !d.id.startsWith(`${batchId}-`)));
    }, 3800);
  };

  return (
    <div className="mobile-shell">
      <audio ref={audioRef} src="/Resah.mp3" loop preload="auto" />

      {/* Opening Cover */}
      <div className={`cover ${opened ? 'is-open' : ''}`}>
        <div className="cover-inner">
          <p className="cover-date">26 · 12 · 2022</p>
          <h1 className="cover-names">Habi &amp; Sinta</h1>
          <p className="cover-desc">
            Catatan kecil untuk empat tahun yang kita jalani bersama.
          </p>
          <button type="button" className="cover-btn" onClick={handleOpen}>
            Buka Surat
          </button>
          <span className="cover-audio-hint">Putar &ldquo;Resah&rdquo; saat dibuka</span>
        </div>
      </div>

      {/* Minimal Top Bar */}
      <header className="topbar">
        <span className="topbar-title">
          {page === 'memories' ? 'Kenangan Kita' : 'Habi & Sinta'}
        </span>
        <button
          type="button"
          className="audio-btn"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
        >
          <span className={`audio-dot ${isPlaying ? 'is-on' : ''}`} />
          <span>{isPlaying ? 'Resah' : 'Putar'}</span>
        </button>
      </header>

      {page === 'home' ? (
        <main className="page">
          {/* Editorial Header */}
            <section className="hero reveal" data-reveal>
              <p className="eyebrow">Sejak 26 Desember 2022</p>
              <h2 className="hero-title">
                {stats.years} Tahun Bersamamu
              </h2>
              <p className="hero-sub">
                {stats.years} tahun, {stats.months} bulan, {stats.days} hari.
              </p>

              <div className="mini-stats">
                <div className="mini-stat">
                  <strong>{stats.years}</strong>
                  <span>Tahun</span>
                </div>
                <div className="mini-stat">
                  <strong>{stats.totalMonths}</strong>
                  <span>Bulan</span>
                </div>
                <div className="mini-stat">
                  <strong>{stats.totalDays.toLocaleString('id-ID')}</strong>
                  <span>Hari</span>
                </div>
              </div>
            </section>

            {/* Letter + Handwritten Quote */}
              <section className="card letter reveal" data-reveal aria-label="Surat">
                <p className="letter-to">Untuk pacarku yang paling cantik dan yang paling aku sayangii,</p>
                <p className="letter-body">
                  Terima kasih sudah tetap tinggal, sabar, dan berjalan sejauh ini denganku. Ada satu kutipan yang selalu pas setiap kali aku memikirkan kita:
                </p>

                <blockquote className="quote-box">
                  <p>
                    Aku tak tahu berapa banyak pergantian tahun yang masih menanti kita, atau sejauh apa kehidupan akan membawa langkah kita kelak. Namun, di antara segala harapan yang ingin kusampaikan kepada masa depan, ada satu yang selalu kusebut dengan sungguh-sungguh.
                  </p>
                  <p>
                    Semoga aku masih bersamamu ketika waktu kembali membuka lembaran yang baru. Aku ingin menyaksikan impian-impianmu tumbuh menjadi kenyataan, menjadi seseorang yang turut berbahagia atas setiap pencapaianmu, dan tetap berada di sisimu ketika dunia tak berjalan seramah yang kita harapkan.
                  </p>
                  <footer>— Tauhidsud (Journal Enola)</footer>
                </blockquote>
              </section>

              {/* Compact Memories Button Card */}
                <section className="card memories-entry reveal" data-reveal aria-label="Kenangan Kita">
                  <div className="memories-thumbs" aria-hidden="true">
                    {MEMORIES.slice(0, 4).map((m) => (
                      <img key={m.src} src={encodeURI(m.src)} alt="" />
                    ))}
                  </div>
                  <div className="memories-entry-meta">
                    <h3>Kenangan Kita</h3>
                    <p>{MEMORIES.length} foto momen berdua</p>
                  </div>
                  <button type="button" className="btn-primary" onClick={goToMemories}>
                    Lihat Semua Foto →
                  </button>
                </section>

                {/* Simple Closing */}
                  <section className="card closing reveal" data-reveal>
                    <p className="closing-text">
                      Selamat anniversary, Ayy. Semoga langkah kita selalu searah, sesederhana apa pun harinya.
                    </p>
                    <div className="closing-actions">
                      <button
                        type="button"
                        className="heart-btn"
                        onClick={triggerHeartRain}
                        aria-label="Kirim Peluk"
                      >
                        <svg viewBox="0 0 32 29.6" aria-hidden="true">
                          <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" />
                        </svg>
                      </button>
                      <span className="heart-label">
                        {hugs > 0 ? `Peluk terkirim (${hugs})` : 'Kirim Peluk'}
                      </span>
                    </div>
                  </section>

                  <footer className="foot">Habi &amp; Sinta • 26.12.2022</footer>
                </main>
                ) : (
                <main className="page">
                  <div className="memories-nav">
                    <button type="button" className="btn-back" onClick={goHome}>
                      ← Kembali
                    </button>
                    <span className="memories-count">{MEMORIES.length} foto</span>
                  </div>

                  <div className="memories-intro">
                    <h2>Kenangan Kita</h2>
                    <p>Ketuk foto untuk melihat ukuran penuh dan ceritanya.</p>
                  </div>

                  <div className="photo-grid">
                      {
                        MEMORIES.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            className="photo-card reveal"
                            data-reveal
                            style={{ transitionDelay: `${(idx % 2) * 70}ms` }}
                            onClick={() => setActivePhoto(item)}
                          >
                            <div className="photo-thumb">
                              <img src={encodeURI(item.src)} alt={item.title} loading="lazy" />
                            </div>
                            <span className="photo-title">{item.title}</span>
                          </button>
                        ))
                      }
          </div>

                  <div className="memories-bottom">
                    <button type="button" className="btn-back full" onClick={goHome}>
                      ← Kembali ke Surat
                    </button>
                  </div>
                </main>
      )}

                {/* Heart Rain Overlay */}
                {heartRain.length > 0 && (
                  <div className="heart-rain" aria-hidden="true">
                    {heartRain.map((drop) => (
                      <span
                        key={drop.id}
                        className="heart-drop"
                        style={{
                          left: drop.left,
                          fontSize: `${drop.size}px`,
                          animationDuration: `${drop.duration}s`,
                          animationDelay: `${drop.delay}s`,
                          '--drift': `${drop.drift}px`,
                        }}
                      >
                        ♥
                      </span>
                    ))}
                  </div>
                )}

                {/* Lightbox */}
                {activePhoto && (
                  <div className="lightbox" onClick={() => setActivePhoto(null)}>
                    <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
                      <img src={encodeURI(activePhoto.src)} alt={activePhoto.title} />
                      <div className="lightbox-info">
                        <h4>{activePhoto.title}</h4>
                        <p>{activePhoto.caption}</p>
                      </div>
                      <button
                        type="button"
                        className="lightbox-close"
                        onClick={() => setActivePhoto(null)}
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                )}
              </div>
              );
}

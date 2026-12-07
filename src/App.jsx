import { Suspense, lazy, useEffect, useState } from 'react';
import {
  aboutData,
  certificatesData,
  educationData,
  experienceData,
  experienceMeta,
  profileData,
  projectsData,
  techStackRow1,
  techStackRow2
} from './data/portfolio.js';

const LazyHeroCard3D = lazy(() => import('./components/HeroCard3D.jsx'));

const ArrowSvg = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

function TechMarqueeRow({ items, direction, label }) {
  const renderItems = (dup) => (
    <div
      className="tech-marquee-group"
      aria-hidden={dup ? 'true' : undefined}
      role={dup ? undefined : 'list'}
      aria-label={dup ? undefined : label}
    >
      {items.map((tech) => (
        <div
          key={`${dup ? 'dup-' : ''}${tech.name}`}
          className="tech-logo-item"
          role={dup ? undefined : 'listitem'}
          tabIndex={dup ? -1 : 0}
          title={tech.name}
          aria-label={dup ? undefined : tech.name}
        >
          <img
            className={`tech-logo-img${tech.wide ? ' tech-logo-img--wide' : ''}${
              tech.invertDark ? ' tech-logo-img--invert' : ''
            }`}
            src={tech.icon}
            alt={dup ? '' : tech.name}
            width="48"
            height="48"
            loading="lazy"
            decoding="async"
          />
          <span className="tech-logo-tip" aria-hidden="true">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="tech-marquee-row">
      <div className={`tech-marquee-track tech-marquee-track--${direction}`}>
        {renderItems(false)}
        {renderItems(true)}
      </div>
    </div>
  );
}

function ProjectMockVisual({ projectId }) {
  if (projectId === 'scholarhub') {
    return (
      <div className="ui ui-panel mock-card">
        <div className="mock-bar">
          <span className="mock-title">ScholarHub · Seleksi Prodi</span>
          <span className="mock-chip mock-chip--ok">Kuota Aktif</span>
        </div>
        <div className="mock-rows">
          <div className="mock-row">
            <div>
              <strong>Beasiswa Prestasi · D3 MI</strong>
              <span>Berkas transkrip &amp; surat aktif tervalidasi</span>
            </div>
            <em className="mock-tag">24 lolos</em>
          </div>
          <div className="mock-row">
            <div>
              <strong>Beasiswa Mitra · Jurusan TI</strong>
              <span>Pemeriksaan rekomendasi ketua jurusan</span>
            </div>
            <em className="mock-tag mock-tag--wait">8 antre</em>
          </div>
          <div className="mock-row">
            <div>
              <strong>Bantuan UKT · Semester Genap</strong>
              <span>Rekap kuota program studi selesai</span>
            </div>
            <em className="mock-tag">Terbit</em>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'lampungcraft') {
    return (
      <div className="ui ui-panel mock-card">
        <div className="mock-bar">
          <span className="mock-title">LampungCraft · Katalog UMKM</span>
          <span className="mock-chip">4 Kategori</span>
        </div>
        <div className="mock-rows">
          <div className="mock-row">
            <div>
              <strong>Selendang Tapis Pesisir</strong>
              <span>Sentra Kriya Bandar Lampung · Stok tersedia</span>
            </div>
            <em className="mock-tag">Kriya</em>
          </div>
          <div className="mock-row">
            <div>
              <strong>Kopi Bubuk Robusta Liwa</strong>
              <span>UMKM Lampung Barat · Kemasan 250 g</span>
            </div>
            <em className="mock-tag">Pangan</em>
          </div>
          <div className="mock-row">
            <div>
              <strong>Tas Anyam Sulam Usus</strong>
              <span>Pengrajin Lokal · Pemesanan langsung</span>
            </div>
            <em className="mock-tag">Busana</em>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'aquaadapt') {
    return (
      <div className="ui ui-panel mock-card">
        <div className="mock-bar">
          <span className="mock-title">AquaAdapt · Telemetri Kolam</span>
          <span className="mock-chip mock-chip--ok">Sensor Terhubung</span>
        </div>
        <div className="mock-metrics">
          <div className="mock-metric">
            <span>Suhu Air</span>
            <strong>28.4 °C</strong>
          </div>
          <div className="mock-metric">
            <span>Derajat pH</span>
            <strong>7.2 pH</strong>
          </div>
          <div className="mock-metric">
            <span>Jadwal Pakan</span>
            <strong>16:30 WIB</strong>
          </div>
        </div>
        <div className="mock-rows">
          <div className="mock-row">
            <div>
              <strong>Takaran Pakan Otomatis AI</strong>
              <span>Menyesuaikan nafsu makan &amp; suhu permukaan kolam</span>
            </div>
            <em className="mock-tag">Aktif</em>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ui ui-panel mock-card">
      <div className="mock-bar">
        <span className="mock-title">VELOURA · Mobile</span>
        <span className="mock-chip">Keranjang (3)</span>
      </div>
      <div className="mock-rows">
        <div className="mock-row">
          <div>
            <strong>Tas Bahu Kulit Sintetis</strong>
            <span>Varian Hitam &amp; Krem · Ukuran Medium</span>
          </div>
          <em className="mock-tag">Tersedia</em>
        </div>
        <div className="mock-row">
          <div>
            <strong>Sepatu Kerja Hak Rendah</strong>
            <span>Ukuran 37 s.d. 40 · Gudang Kedaton</span>
          </div>
          <em className="mock-tag">Tersedia</em>
        </div>
        <div className="mock-row">
          <div>
            <strong>Dompet Lipat Kancing Magnet</strong>
            <span>6 slot kartu · Pengiriman instan lokal</span>
          </div>
          <em className="mock-tag">Siap kirim</em>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState('light');
  const [canMount3D, setCanMount3D] = useState(false);
  const [card3DReady, setCard3DReady] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('er-theme');
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch {
      // Ignore storage restrictions in private contexts.
    }

    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced) {
      setCanMount3D(true);
    }

    let cleanupGlyph = null;
    const glyphCanvas = document.getElementById('hero-glyph-canvas');
    if (glyphCanvas) {
      import('./components/GlyphBackground.jsx').then(({ mountGlyphCanvas }) => {
        cleanupGlyph = mountGlyphCanvas(glyphCanvas, {
          hostEl: glyphCanvas.closest('section.hero')
        });
      });
    }

    let cleanupNav = null;
    const navBarEl = document.querySelector('header.nav > .wrap.nav__bar');
    if (navBarEl) {
      import('./components/LiquidGlassNavbar.js').then(({ mountLiquidGlassBar }) => {
        cleanupNav = mountLiquidGlassBar(navBarEl);
      });
    }

    let cleanupEnv = null;
    const aboutSectionEl = document.getElementById('prinsip');
    if (aboutSectionEl) {
      import('./components/AboutEnvelope.js').then(({ mountAboutEnvelope }) => {
        cleanupEnv = mountAboutEnvelope(aboutSectionEl);
      });
    }

    let cleanupWheel = null;
    const expSectionEl = document.getElementById('experience');
    if (expSectionEl) {
      import('./components/ExperienceWheel.js').then(({ mountExperienceWheel }) => {
        cleanupWheel = mountExperienceWheel(expSectionEl);
      });
    }

    return () => {
      if (cleanupGlyph) cleanupGlyph();
      if (cleanupNav) cleanupNav();
      if (cleanupEnv) cleanupEnv();
      if (cleanupWheel) cleanupWheel();
    };
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem('er-theme', next);
    } catch {
      // Ignore storage restrictions.
    }
  };

  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Langsung ke isi
          </a>
          <a
            className="nav__logo nav__logo--vald"
            href="#top"
            aria-label="vald.dev, kembali ke beranda"
          >
            <span className="nav__brand-main">vald</span>
            <span className="nav__brand-ext">.dev</span>
          </a>

          <nav className="nav__links" aria-label="Navigasi utama">
            <div className="nav__item">
              <a className="nav__link" href="#top">
                Home
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#prinsip">
                About Me
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#arsitektur">
                Tech Stack
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#proyek">
                Projects
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#experience">
                Experience
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#credentials">
                Credentials
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#unggulan">
                Gallery
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#booking">
                Contact
              </a>
            </div>
          </nav>

          <div className="nav__actions">
            <button
              id="theme-toggle-btn"
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              title={
                theme === 'dark'
                  ? 'Ganti ke tampilan terang'
                  : 'Ganti ke tampilan gelap'
              }
              aria-label={
                theme === 'dark'
                  ? 'Ganti ke tampilan terang'
                  : 'Ganti ke tampilan gelap'
              }
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
              <span id="theme-toggle-label" className="sr-only">
                {theme === 'dark' ? 'Terang' : 'Gelap'}
              </span>
            </button>

            <a className="btn btn--primary" href="#booking">
              Send Message
              <ArrowSvg />
            </a>
          </div>

          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu navigasi"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* SCREEN 1: HERO WITH GLYPH CANVAS + BOTTOM FADE + LIVE 3D LANYARD */}
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <canvas
            id="hero-glyph-canvas"
            className="hero-glyph-canvas"
            aria-hidden="true"
          />
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-7">
                <p className="hero-greeting">{profileData.greeting}</p>
                <h1 id="hero-h" className="hero-name">
                  {profileData.headline}
                </h1>
                <p className="hero-typing-row" aria-live="polite">
                  <span id="hero-typing-text">{profileData.typingRoles[0]}</span>
                  <span className="hero-typing-cursor" aria-hidden="true">|</span>
                </p>
                <p className="hero__lead hero-bio">{profileData.lead}</p>

                <div className="hero-socials" aria-label="Tautan media sosial dan kontak cepat">
                  <a
                    className="hero-social-btn"
                    href={profileData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Egi Rivaldi"
                    title="WhatsApp"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </a>
                  <a
                    className="hero-social-btn"
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Egi Rivaldi"
                    title="LinkedIn"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                  <a
                    className="hero-social-btn"
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Egi Rivaldi"
                    title="GitHub"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>
                  <a
                    className="hero-social-btn"
                    href={`mailto:${profileData.email}`}
                    aria-label="Email Egi Rivaldi"
                    title="Email"
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </a>
                </div>

                <div className="hero-cta-row">
                  <a className="hero-btn-solid" href="#proyek">
                    Eksplorasi Portofolio
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 5v14" />
                      <path d="m19 12-7 7-7-7" />
                    </svg>
                  </a>
                  <a
                    className="hero-btn-tint"
                    href={profileData.cvUrl}
                    download="CV-Egi-Rivaldi.pdf"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="12" y1="18" x2="12" y2="12" />
                      <polyline points="9 15 12 18 15 15" />
                    </svg>
                    Unduh CV (PDF)
                  </a>
                  <button
                    id="hero-copy-contact"
                    type="button"
                    className="hero-copy-chip"
                    data-copy={profileData.email}
                    aria-label="Salin alamat email Egi Rivaldi"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span id="hero-copy-label">{profileData.email}</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                </div>
              </div>

              <div
                className={`hero__art id3d-stage span-5 start-8${
                  card3DReady ? ' is-3d-ready' : ''
                }`}
              >
                {/* Instant 3-lanyard visual preview: matches 3D layout from 0ms, zero freeze jump */}
                <div className="id-poster" aria-hidden={card3DReady ? 'true' : undefined}>
                  <div className="id-poster__trio">
                    {/* Left background blurred lanyard */}
                    <div className="id-poster__unit id-poster__unit--left" aria-hidden="true">
                      <div className="id-poster__strap id-poster__strap--left" />
                      <div className="id-poster__clip id-poster__clip--sm" />
                      <div className="id-poster__card id-poster__card--side">
                        <img
                          className="id-poster__side-img"
                          src="images/idcard-back-pointer.jpg"
                          alt=""
                          width="175"
                          height="276"
                          fetchPriority="high"
                        />
                      </div>
                    </div>

                    {/* Right background blurred lanyard */}
                    <div className="id-poster__unit id-poster__unit--right" aria-hidden="true">
                      <div className="id-poster__strap id-poster__strap--right" />
                      <div className="id-poster__clip id-poster__clip--sm" />
                      <div className="id-poster__card id-poster__card--side">
                        <img
                          className="id-poster__side-img"
                          src="images/idcard-back-hmj.jpg"
                          alt=""
                          width="175"
                          height="276"
                          fetchPriority="high"
                        />
                      </div>
                    </div>

                    {/* Center sharp foreground lanyard */}
                    <div className="id-poster__unit id-poster__unit--main">
                      <div className="id-poster__strap" aria-hidden="true" />
                      <div className="id-poster__clip" aria-hidden="true" />
                      <div className="id-poster__card">
                        <img
                          className="id-poster__photo"
                          src="images/egi-rivaldi-poster.jpg"
                          srcSet="images/egi-rivaldi-poster-sm.jpg 136w, images/egi-rivaldi-poster.jpg 352w"
                          sizes="(max-width: 639px) 180px, 268px"
                          alt="Potret formal Egi Rivaldi mengenakan jas biru tua"
                          width="268"
                          height="368"
                          fetchPriority="high"
                          data-source="client"
                          data-subject="Egi Rivaldi"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mount container for pre-rendered static build + dev mode fallback */}
                <div
                  id="hero-3d-mount"
                  className="id3d-mount"
                  data-portrait={profileData.portrait}
                >
                  {canMount3D && (
                    <Suspense fallback={null}>
                      <LazyHeroCard3D
                        portraitSrc={profileData.portrait}
                        onReady={() => setCard3DReady(true)}
                      />
                    </Suspense>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 2: ABOUT ME — INTERACTIVE ROYAL-BLUE ENVELOPE REVEAL */}
        <section
          className="section about-env-section"
          id="prinsip"
          data-env-state="closed"
          aria-labelledby="about-me-h"
        >
          <div className="wrap">
            <div className="about-env-layout">
              {/* LEFT COLUMN (starts centered when closed on desktop, glides left on open) */}
              <div className="about-env-col">
                <div className="about-env-stage">
                  <div
                    id="about-envelope-trigger"
                    className="env-card"
                    role="button"
                    tabIndex={0}
                    aria-expanded="false"
                    aria-controls="about-me-content"
                    aria-label="Buka amplop About Me untuk melihat foto pribadi dan profil Egi Rivaldi"
                  >
                    {/* Layer 1 & 2: Envelope Back Body + Inner Lining */}
                    <div className="env-back" aria-hidden="true">
                      <div className="env-lining" />
                    </div>

                    {/* Layer 3: Textured Soft-White Letter Paper + Personal Portrait Photo */}
                    <div className="env-pocket-clip">
                      <figure className="env-letter">
                        <div className="env-letter__photo-wrap">
                          <img
                            className="env-letter__photo"
                            src={aboutData.portrait}
                            alt={aboutData.portraitAlt}
                            width="640"
                            height="853"
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="env-letter__fade" aria-hidden="true" />
                        </div>
                        <figcaption className="env-letter__caption">
                          <span>Egi Rivaldi</span>
                          <span className="env-letter__dot" aria-hidden="true" />
                          <span>Polinela</span>
                        </figcaption>
                      </figure>
                    </div>

                    {/* Layer 4: Envelope Front V-Pocket (sits in front of bottom of letter/photo) */}
                    <svg
                      className="env-front"
                      viewBox="0 0 390 268"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="envLeftG" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#163b9e" />
                          <stop offset="100%" stopColor="#0d2568" />
                        </linearGradient>
                        <linearGradient id="envRightG" x1="1" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#12328a" />
                          <stop offset="100%" stopColor="#0a1d54" />
                        </linearGradient>
                        <linearGradient id="envBottomG" x1="0.5" y1="0" x2="0.5" y2="1">
                          <stop offset="0%" stopColor="#1a44b5" />
                          <stop offset="100%" stopColor="#0c2261" />
                        </linearGradient>
                      </defs>
                      <polygon points="0,0 198,144 0,268" fill="url(#envLeftG)" />
                      <polygon points="390,0 192,144 390,268" fill="url(#envRightG)" />
                      <path
                        d="M0,268 L166,134 Q195,112 224,134 L390,268 Z"
                        fill="url(#envBottomG)"
                      />
                      <path
                        d="M0,268 L166,134 Q195,112 224,134 L390,268"
                        fill="none"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.2"
                      />
                      <line
                        x1="0"
                        y1="0"
                        x2="166"
                        y2="134"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1"
                      />
                      <line
                        x1="390"
                        y1="0"
                        x2="224"
                        y2="134"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1"
                      />
                    </svg>

                    {/* Layer 5: 3D Rotating Top Flap + Minimalist Personal Seal */}
                    <div className="env-flap" aria-hidden="true">
                      <svg
                        className="env-flap__svg"
                        viewBox="0 0 390 168"
                        preserveAspectRatio="none"
                      >
                        <defs>
                          <linearGradient id="envFlapG" x1="0.5" y1="0" x2="0.5" y2="1">
                            <stop offset="0%" stopColor="#1f4ecc" />
                            <stop offset="100%" stopColor="#112f82" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,0 L390,0 L216,144 Q195,161 174,144 Z"
                          fill="url(#envFlapG)"
                        />
                        <path
                          d="M0,0 L174,144 Q195,161 216,144 L390,0"
                          fill="none"
                          stroke="rgba(255,255,255,0.22)"
                          strokeWidth="1.2"
                        />
                      </svg>
                      <span className="env-seal">ER</span>
                    </div>
                  </div>

                  <p className="env-hint" aria-hidden="true">
                    <span className="env-hint__dot" />
                    Tap to Open
                  </p>
                </div>
              </div>

              {/* VERTICAL ROYAL-BLUE ACCENT DIVIDER */}
              <div className="about-divider" aria-hidden="true" />

              {/* RIGHT COLUMN: ABOUT ME & EDUCATIONAL BACKGROUND */}
              <div id="about-me-content" className="about-copy-col">
                <h2 id="about-me-h" className="about-title">
                  {aboutData.title}
                </h2>

                <div className="about-paper-box">
                  <div className="about-paragraphs">
                    {aboutData.paragraphs.map((text, idx) => (
                      <p key={idx} className="about-desc">
                        {text}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="about-edu">
                  <h3 className="about-edu__title">{aboutData.educationTitle}</h3>
                  <ul className="about-edu__list">
                    {aboutData.education.map((edu) => (
                      <li key={edu.id} className="about-edu__item">
                        <div className="about-edu__logo" aria-hidden={edu.logo ? undefined : 'true'}>
                          {edu.logo ? (
                            <img
                              src={edu.logo}
                              alt={`Logo ${edu.institution}`}
                              width="40"
                              height="40"
                              loading="lazy"
                            />
                          ) : (
                            <span className="about-edu__monogram">{edu.monogram}</span>
                          )}
                        </div>
                        <div className="about-edu__info">
                          <div className="about-edu__head">
                            <strong className="about-edu__inst">{edu.institution}</strong>
                            <span className="about-edu__period">{edu.period}</span>
                          </div>
                          <p className="about-edu__sub">{edu.subtitle}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 3: TECH STACK & PROGRAMMING LANGUAGE (DUAL-ROW LOGO MARQUEE) */}
        <section
          className="section tech-stack-section"
          id="arsitektur"
          aria-labelledby="arsitektur-h"
        >
          <div className="wrap tech-stack-inner">
            <h2 id="arsitektur-h" className="tech-stack-title">
              Tech Stack &amp; Programming Language
            </h2>
            <div className="tech-marquee-wrap">
              <TechMarqueeRow
                items={techStackRow1}
                direction="right"
                label="Frameworks, Database, dan Infrastruktur Cloud"
              />
              <TechMarqueeRow
                items={techStackRow2}
                direction="left"
                label="Bahasa Pemrograman, Tools, Desain, dan IoT"
              />
            </div>
          </div>
        </section>

        {/* SCREEN 4: PORTOFOLIO PROYEK (3-COLUMN GLASSMORPHISM GRID + LIGHTBOX PREVIEW) */}
        <section
          className="section projects-section"
          id="proyek"
          aria-labelledby="proyek-h"
        >
          <div className="wrap">
            <h2 id="proyek-h" className="projects-title">
              Portofolio Proyek
            </h2>

            <div className="proj-grid">
              {projectsData
                .filter((proj) => proj.published !== false)
                .map((proj) => (
                <article key={proj.id} className="proj-card">
                  <div className="proj-card__media">
                    <span className="proj-card__badge">{proj.category}</span>
                    {proj.screenshot ? (
                      <button
                        type="button"
                        className="proj-card__media-btn"
                        data-lightbox-src={proj.screenshot}
                        data-lightbox-title={proj.title}
                        aria-label={`Lihat gambar penuh ${proj.title}`}
                        onClick={() =>
                          setLightbox({
                            src: proj.screenshot,
                            title: proj.title
                          })
                        }
                      >
                        <img
                          className="proj-card__img"
                          src={proj.screenshot}
                          alt={`Tangkapan layar ${proj.title}`}
                          width="800"
                          height="500"
                          style={
                            proj.screenshotPos
                              ? { objectPosition: proj.screenshotPos }
                              : undefined
                          }
                          loading="lazy"
                        />
                        <span className="proj-card__zoom" aria-hidden="true">
                          <span className="proj-card__zoom-pill">
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="11" cy="11" r="8" />
                              <path d="m21 21-4.3-4.3" />
                              <path d="M11 8v6" />
                              <path d="M8 11h6" />
                            </svg>
                            Klik untuk Lihat Gambar Penuh
                          </span>
                        </span>
                      </button>
                    ) : (
                      <div className="proj-card__mock-wrap">
                        <ProjectMockVisual projectId={proj.id} />
                      </div>
                    )}
                  </div>

                  <div className="proj-card__body">
                    <h3 className="proj-card__title">{proj.title}</h3>
                    <p className="proj-card__desc">{proj.summary}</p>

                    <div className="proj-card__tech">
                      <p className="proj-card__tech-label">
                        Teknologi yang digunakan:
                      </p>
                      <div
                        className="proj-card__tech-list"
                        aria-label={`Teknologi ${proj.title}`}
                      >
                        {proj.stack.map((tech) => (
                          <span key={tech} className="proj-tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="proj-card__actions">
                      {proj.repoUrl ? (
                        <a
                          className="proj-btn proj-btn--repo"
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                          </svg>
                          Lihat Repo
                        </a>
                      ) : (
                        <span className="proj-btn proj-btn--muted" aria-disabled="true">
                          Dokumentasi Segera
                        </span>
                      )}

                      {proj.demoUrl && (
                        <a
                          className="proj-btn proj-btn--demo"
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={
                            proj.isSelfSite
                              ? `Buka ${proj.demoUrl} di tab baru`
                              : `Kunjungi Live Website ${proj.name}`
                          }
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          Live Website
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SCREEN 5: EXPERIENCE — INTERACTIVE 3D PORTRAIT JOURNEY WHEEL */}
        <section
          className="section expw-section"
          id="experience"
          aria-labelledby="experience-h"
        >
          {/* Desktop Sticky 3D Ring-to-Vertical-Drum Stage */}
          <div className="expw-desktop">
            <div className="expw-sticky">
              <div
                className="expw-stage"
                tabIndex={0}
                role="listbox"
                aria-label="Experience Journey 3D Wheel"
              >
                <div className="expw-wheel">
                  {experienceData.map((item, idx) => (
                    <div
                      key={item.id}
                      id={`expw-card-${idx}`}
                      className={`expw-card${idx === 0 ? ' is-front' : ''}`}
                      role="option"
                      aria-selected={idx === 0 ? 'true' : 'false'}
                    >
                      <div className="expw-card__face">
                        {item.image ? (
                          <button
                            type="button"
                            className={`expw-card__btn${
                              item.imageFit === 'contain' ? ' expw-card__btn--poster' : ''
                            }`}
                            data-lightbox-src={item.image}
                            data-lightbox-title={`${item.chapter} · ${item.position} (${item.organization})`}
                            aria-label={`Lihat penuh ${item.imageAlt}`}
                            onClick={() =>
                              setLightbox({
                                src: item.image,
                                title: `${item.chapter} · ${item.position} (${item.organization})`
                              })
                            }
                          >
                            <img
                              className={`expw-card__img expw-card__img--${item.imageFit || 'cover'}`}
                              src={item.image}
                              alt={item.imageAlt}
                              draggable="false"
                              loading="lazy"
                              decoding="async"
                            />
                            <span className="expw-card__zoom-hint" aria-hidden="true">
                              View Full
                            </span>
                          </button>
                        ) : (
                          <div className="expw-card__cover">
                            <span className="expw-cover__num">01</span>
                            <span className="expw-cover__year">{item.period}</span>
                            <strong className="expw-cover__title">{item.title}</strong>
                            <span className="expw-cover__org">{item.organization}</span>
                            <span className="expw-cover__tag">Polinela · D3 MI</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phase 01 Ring Center Title */}
              <div className="expw-intro">
                <p className="expw-eyebrow">Experience Journey</p>
                <h2 id="experience-h" className="expw-intro__title">
                  {experienceMeta.title}
                </h2>
                <p className="expw-intro__desc">{experienceMeta.description}</p>
                <p className="expw-intro__cue" aria-hidden="true">
                  <span className="expw-intro__dot" />
                  Scroll to Discover
                </p>
              </div>

              {/* Phase 02-04 Right Storytelling Column */}
              <div className="expw-story-col">
                <div className="expw-story-wrap">
                  {/* Journey Progress Bar + Chapter Counter + Milestone Controls */}
                  <div className="expw-progress-head">
                    <div className="expw-progress-top">
                      <span className="expw-progress-label">
                        {experienceMeta.title}
                      </span>
                      <span id="expw-counter" className="expw-counter">
                        01 / {String(experienceData.length).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="expw-progress-track" aria-hidden="true">
                      <div
                        id="expw-progress-fill"
                        className="expw-progress-fill"
                        style={{ width: `${(1 / experienceData.length) * 100}%` }}
                      />
                    </div>
                    <div className="expw-controls">
                      <div
                        className="expw-dots"
                        role="navigation"
                        aria-label="Navigasi chapter pengalaman"
                      >
                        {experienceData.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            className={`expw-dot-btn${idx === 0 ? ' is-active' : ''}`}
                            aria-current={idx === 0 ? 'step' : 'false'}
                            aria-label={`Buka ${item.chapter}: ${item.position}`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </button>
                        ))}
                      </div>
                      <div className="expw-arrows">
                        <button
                          id="expw-prev"
                          type="button"
                          className="expw-arrow-btn"
                          aria-label="Chapter sebelumnya"
                          disabled
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m18 15-6-6-6 6" />
                          </svg>
                        </button>
                        <button
                          id="expw-next"
                          type="button"
                          className="expw-arrow-btn"
                          aria-label="Chapter berikutnya"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Synchronized Chapter Storytelling Panels */}
                  <div className="expw-story-stack">
                    {experienceData.map((item, idx) => (
                      <article
                        key={item.id}
                        className={`expw-story-item${idx === 0 ? ' is-active' : ''}`}
                        aria-hidden={idx === 0 ? 'false' : 'true'}
                      >
                        <div className="expw-story-meta">
                          <span className="expw-chapter-pill">{item.chapter}</span>
                          {item.period && (
                            <span className="expw-period-pill">{item.period}</span>
                          )}
                          {item.status === 'present' && (
                            <span className="expw-present-pill">
                              <span className="expw-present-dot" aria-hidden="true" />
                              Present
                            </span>
                          )}
                        </div>

                        <p className="expw-story-subtitle">{item.title}</p>
                        <h3 className="expw-story-pos">{item.position}</h3>
                        <p className="expw-story-org">
                          {item.organization}
                          {item.cabinet ? (
                            <span className="expw-story-cabinet"> · {item.cabinet}</span>
                          ) : null}
                        </p>

                        <p className="expw-story-desc">{item.description}</p>

                        {item.contributions && item.contributions.length > 0 && (
                          <div className="expw-contrib">
                            <h4 className="expw-contrib__title">Key Contributions</h4>
                            <ul className="expw-contrib__list">
                              {item.contributions.map((contrib, cIdx) => (
                                <li key={cIdx} className="expw-contrib__item">
                                  <span className="expw-contrib__bullet" aria-hidden="true" />
                                  <span>{contrib}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {idx === experienceData.length - 1 && (
                          <div className="expw-closing">
                            <strong>{experienceMeta.closingTitle}</strong>
                            <span>{experienceMeta.closingSubtitle}</span>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Reduced-Motion Vertical Storytelling Fallback */}
          <div className="expw-mobile">
            <div className="wrap">
              <div className="sec-head-center">
                <p className="sec-eyebrow">Experience Journey</p>
                <h2 className="sec-title-center">{experienceMeta.title}</h2>
                <p className="sec-sub-center">{experienceMeta.description}</p>
              </div>
              <div className="expw-mobile-list">
                {experienceData.map((item, idx) => (
                  <article key={item.id} className="expw-mcard">
                    <div className="expw-mcard__media">
                      {item.image ? (
                        <button
                          type="button"
                          className={`expw-card__btn${
                            item.imageFit === 'contain' ? ' expw-card__btn--poster' : ''
                          }`}
                          data-lightbox-src={item.image}
                          data-lightbox-title={`${item.chapter} · ${item.position}`}
                          aria-label={`Lihat penuh ${item.imageAlt}`}
                          onClick={() =>
                            setLightbox({
                              src: item.image,
                              title: `${item.chapter} · ${item.position}`
                            })
                          }
                        >
                          <img
                            className={`expw-card__img expw-card__img--${item.imageFit || 'cover'}`}
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                      ) : (
                        <div className="expw-card__cover">
                          <span className="expw-cover__num">01</span>
                          <span className="expw-cover__year">{item.period}</span>
                          <strong className="expw-cover__title">{item.title}</strong>
                          <span className="expw-cover__org">{item.organization}</span>
                          <span className="expw-cover__tag">Polinela · D3 MI</span>
                        </div>
                      )}
                    </div>
                    <div className="expw-mcard__body">
                      <div className="expw-story-meta">
                        <span className="expw-chapter-pill">{item.chapter}</span>
                        {item.period && (
                          <span className="expw-period-pill">{item.period}</span>
                        )}
                        {item.status === 'present' && (
                          <span className="expw-present-pill">
                            <span className="expw-present-dot" aria-hidden="true" />
                            Present
                          </span>
                        )}
                      </div>
                      <h3 className="expw-story-pos">{item.position}</h3>
                      <p className="expw-story-org">
                        {item.organization}
                        {item.cabinet ? (
                          <span className="expw-story-cabinet"> · {item.cabinet}</span>
                        ) : null}
                      </p>
                      <p className="expw-story-desc">{item.description}</p>
                      {item.contributions && item.contributions.length > 0 && (
                        <div className="expw-contrib">
                          <h4 className="expw-contrib__title">Key Contributions</h4>
                          <ul className="expw-contrib__list">
                            {item.contributions.map((contrib, cIdx) => (
                              <li key={cIdx} className="expw-contrib__item">
                                <span className="expw-contrib__bullet" aria-hidden="true" />
                                <span>{contrib}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {idx === experienceData.length - 1 && (
                        <div className="expw-closing">
                          <strong>{experienceMeta.closingTitle}</strong>
                          <span>{experienceMeta.closingSubtitle}</span>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 6: CREDENTIALS — GLASSMORPHISM CERTIFICATES GRID (IMAGE ON TOP) */}
        <section
          className="section cred-section"
          id="credentials"
          aria-labelledby="credentials-h"
        >
          <div className="wrap">
            <div className="sec-head-center">
              <p className="sec-eyebrow">Credentials &amp; Achievements</p>
              <h2 id="credentials-h" className="sec-title-center">
                Sertifikat &amp; Penghargaan
              </h2>
              <p className="sec-sub-center">
                Kumpulan sertifikasi kompetensi, prestasi kompetisi tingkat nasional,
                kepanitiaan internasional, dan kontribusi selama perkuliahan.
              </p>
            </div>

            <div className="cert-grid">
              {certificatesData.map((cert) => (
                <article key={cert.id} className="cert-card">
                  {/* CERTIFICATE IMAGE ON TOP (per user request) */}
                  <div className="cert-card__media">
                    <button
                      type="button"
                      className="cert-card__media-btn"
                      data-lightbox-src={cert.image}
                      data-lightbox-title={`${cert.title} — ${cert.issuer}`}
                      aria-label={`Lihat sertifikat ${cert.title} dalam resolusi penuh`}
                      onClick={() =>
                        setLightbox({
                          src: cert.image,
                          title: `${cert.title} — ${cert.issuer}`
                        })
                      }
                    >
                      <img
                        className="cert-card__img"
                        src={cert.image}
                        alt={`Sertifikat ${cert.title} dari ${cert.issuer}`}
                        width="800"
                        height="560"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="cert-card__zoom" aria-hidden="true">
                        <span className="cert-card__zoom-pill">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                            <path d="M11 8v6" />
                            <path d="M8 11h6" />
                          </svg>
                          Klik untuk Zoom
                        </span>
                      </span>
                    </button>
                  </div>

                  {/* DETAILS BELOW IMAGE */}
                  <div className="cert-card__body">
                    <div className="cert-card__meta">
                      <span className="cert-card__cat">{cert.category}</span>
                      <span className="cert-card__date">{cert.date}</span>
                    </div>

                    <h3 className="cert-card__title">{cert.title}</h3>

                    <p className="cert-card__issuer">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="6" />
                        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                      <span>{cert.issuer}</span>
                    </p>

                    {cert.credentialId && (
                      <p className="cert-card__id">ID: {cert.credentialId}</p>
                    )}

                    <p className="cert-card__desc">{cert.description}</p>

                    <div className="cert-card__actions">
                      <button
                        type="button"
                        className="cert-btn cert-btn--zoom"
                        data-lightbox-src={cert.image}
                        data-lightbox-title={`${cert.title} — ${cert.issuer}`}
                        onClick={() =>
                          setLightbox({
                            src: cert.image,
                            title: `${cert.title} — ${cert.issuer}`
                          })
                        }
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                        </svg>
                        Resolusi Penuh
                      </button>

                      {cert.verifyUrl && (
                        <a
                          className="cert-btn cert-btn--verify"
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          Verifikasi
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SCREEN 7: GALLERY — TEMPORARY NOT FOUND PLACEHOLDER */}
        <section
          className="section gallery-nf-section"
          id="unggulan"
          aria-labelledby="unggulan-h"
        >
          <div className="wrap">
            <div className="gallery-nf-card">
              <span className="gallery-nf-code">404</span>
              <p className="sec-eyebrow">Gallery</p>
              <h2 id="unggulan-h" className="gallery-nf-title">
                Gallery Not Found
              </h2>
              <p className="gallery-nf-desc">
                Koleksi galeri foto dan dokumentasi kegiatan belum diunggah. Bagian ini
                akan segera diperbarui dengan momen proyek, organisasi, dan karya visual
                terbaru.
              </p>
              <div className="gallery-nf-actions">
                <a className="hero-btn-tint" href="#experience">
                  Lihat Experience Journey
                </a>
                <a className="hero-btn-solid" href="#booking">
                  Hubungi Saya
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SCREEN 8: CONTACT — GLASSMORPHISM SOCIAL HUB & WHATSAPP DIRECT FORM */}
        <section
          className="section contact-glass-section"
          id="booking"
          aria-labelledby="diskusi-h"
        >
          <div className="wrap">
            <div className="contact-glass-grid">
              {/* LEFT COLUMN: SOCIAL & DIRECT CONTACT CARDS */}
              <div className="contact-left">
                <div className="contact-glass-card contact-intro-card">
                  <p className="contact-eyebrow">// CONNECT &amp; COLLABORATE</p>
                  <h2 id="diskusi-h" className="contact-title">
                    Terhubung Lewat Media Sosial
                  </h2>
                  <p className="contact-desc">
                    Jangan ragu untuk menyapa, berdiskusi mengenai proyek aplikasi web,
                    mobile, IoT, maupun peluang PKL dan kolaborasi melalui platform berikut:
                  </p>
                </div>

                <div className="contact-social-grid">
                  <a
                    className="contact-glass-card contact-tile"
                    href={profileData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-tile__icon contact-tile__icon--wa" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                    </span>
                    <span className="contact-tile__label">WHATSAPP</span>
                    <strong className="contact-tile__val">{profileData.whatsappDisplay}</strong>
                    <span className="contact-tile__cta contact-tile__cta--wa">Buka Chat →</span>
                  </a>

                  <a
                    className="contact-glass-card contact-tile"
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-tile__icon contact-tile__icon--blue" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </span>
                    <span className="contact-tile__label">LINKEDIN</span>
                    <strong className="contact-tile__val">Profil Profesional</strong>
                    <span className="contact-tile__cta">Kunjungi Profil →</span>
                  </a>

                  <a
                    className="contact-glass-card contact-tile"
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-tile__icon contact-tile__icon--ink" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                    </span>
                    <span className="contact-tile__label">GITHUB</span>
                    <strong className="contact-tile__val">EgiRivaldi</strong>
                    <span className="contact-tile__cta">Lihat Repositori →</span>
                  </a>

                  <a
                    className="contact-glass-card contact-tile"
                    href={profileData.cvUrl}
                    download="CV-Egi-Rivaldi.pdf"
                  >
                    <span className="contact-tile__icon contact-tile__icon--blue" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="12" y1="18" x2="12" y2="12" />
                        <polyline points="9 15 12 18 15 15" />
                      </svg>
                    </span>
                    <span className="contact-tile__label">CURRICULUM VITAE</span>
                    <strong className="contact-tile__val">CV Egi Rivaldi</strong>
                    <span className="contact-tile__cta">Unduh PDF →</span>
                  </a>
                </div>

                <a
                  className="contact-glass-card contact-email-bar"
                  href={`mailto:${profileData.email}`}
                >
                  <div className="contact-email-bar__left">
                    <span className="contact-tile__icon contact-tile__icon--blue" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div>
                      <span className="contact-tile__label">EMAIL LANGSUNG</span>
                      <strong className="contact-tile__val">{profileData.email}</strong>
                    </div>
                  </div>
                  <span className="contact-tile__cta">Kirim Email →</span>
                </a>
              </div>

              {/* RIGHT COLUMN: GLASSMORPHISM DIRECT WHATSAPP FORM */}
              <div className="contact-glass-card contact-form-card">
                <div className="contact-form-head">
                  <span className="contact-tile__icon contact-tile__icon--blue" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                  </span>
                  <div>
                    <h3>Formulir WhatsApp Langsung</h3>
                    <p>
                      Otomatis menyusun pesan terstruktur dan membuka chat WhatsApp resmi ke
                      Egi Rivaldi.
                    </p>
                  </div>
                </div>

                <form
                  id="contact-wa-form"
                  className="contact-wa-form"
                  data-wa-number={profileData.whatsappNumber}
                  noValidate
                >
                  <div className="contact-form-row">
                    <div className="cfield">
                      <label htmlFor="cw-name">
                        NAMA ANDA <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="cw-name"
                        name="name"
                        type="text"
                        placeholder="Nama lengkap atau instansi"
                        autoComplete="name"
                        required
                      />
                    </div>
                    <div className="cfield">
                      <label htmlFor="cw-contact">
                        NO. WA / KONTAK ANDA <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="cw-contact"
                        name="contact"
                        type="text"
                        placeholder="Contoh: 0812xxxx / email"
                        required
                      />
                    </div>
                  </div>

                  <div className="cfield">
                    <label htmlFor="cw-category">KATEGORI KEBUTUHAN PROYEK</label>
                    <input
                      id="cw-category"
                      name="category"
                      type="text"
                      placeholder="Contoh: Website, Sistem Informasi, Mobile App, IoT, PKL"
                    />
                  </div>

                  <div className="cfield">
                    <label htmlFor="cw-message">
                      DETAIL PESAN ATAU RENCANA PROYEK <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="cw-message"
                      name="message"
                      rows={4}
                      placeholder="Jelaskan kebutuhan, ide fitur yang diinginkan, estimasi timeline, atau pertanyaan Anda..."
                      required
                    />
                  </div>

                  <p id="cw-status" className="contact-form-status" role="status" />

                  <button type="submit" className="contact-wa-submit">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    Kirim Pesan ke WhatsApp →
                  </button>

                  <p className="contact-form-note">
                    Pesan akan langsung membuka chat WhatsApp resmi tanpa menyimpan data di
                    server.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SCREEN 9: CLOSE & FOOTER */}
      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Bangun sistem aplikasi bersama Egi Rivaldi</h2>
              <p className="t-small muted">
                Pengembangan aplikasi web, mobile, dan basis data di Bandar Lampung.
              </p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#booking">
              {profileData.primaryCta}
              <ArrowSvg />
            </a>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <span className="mark" data-mark="arc" aria-hidden="true" />
                  {profileData.name}
                </a>
                <p className="footer__lede">
                  Pengembang aplikasi web dan mobile di Lampung.
                </p>
              </div>

              <div className="span-2 footer__col">
                <h3>Proyek</h3>
                <ul>
                  <li>
                    <a href="#proyek">ScholarHub POLINELA</a>
                  </li>
                  <li>
                    <a href="#proyek">
                      {projectsData.filter((p) => p.published !== false).length} Proyek Pilihan
                    </a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Arsitektur</h3>
                <ul>
                  <li>
                    <a href="#arsitektur">Perangkat Kerja</a>
                  </li>
                  <li>
                    <a href="#prinsip">Prinsip Sistem</a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Perjalanan</h3>
                <ul>
                  <li>
                    <a href="#experience">Experience</a>
                  </li>
                  <li>
                    <a href="#credentials">Credentials</a>
                  </li>
                </ul>
              </div>

              <div className="span-2 footer__col">
                <h3>Diskusi</h3>
                <ul>
                  <li>
                    <a href="#booking">Kirim Rincian</a>
                  </li>
                  <li>
                    <a
                      href={profileData.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn Resmi
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span className="legal-links">
                <span>&copy; 2026 Egi Rivaldi</span>
                <a href="privacy.html">Privasi</a>
                <a href="terms.html">Ketentuan</a>
              </span>
              <div className="socials">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn Egi Rivaldi"
                >
                  <svg
                    className="ic ic-svg ic-20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
              <span className="credits">
                Nama produk dan logo adalah merek dagang pemilik masing-masing
              </span>
            </div>
          </div>
        </div>
      </footer>

      <div
        id="project-lightbox"
        className={`proj-lightbox${lightbox ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-lightbox-caption"
        hidden={!lightbox}
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightbox(null);
        }}
      >
        <div className="proj-lightbox__frame">
          <button
            id="project-lightbox-close"
            type="button"
            className="proj-lightbox__close"
            aria-label="Tutup pratinjau gambar"
            onClick={() => setLightbox(null)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img
            id="project-lightbox-img"
            className="proj-lightbox__img"
            src={lightbox ? lightbox.src : 'projects/scholarhub-polinela.png'}
            alt={lightbox ? lightbox.title : ''}
          />
        </div>
        <p id="project-lightbox-caption" className="proj-lightbox__caption">
          {lightbox ? lightbox.title : ''}
        </p>
      </div>
    </>
  );
}

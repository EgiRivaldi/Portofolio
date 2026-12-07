import { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const hero3DModulePromise =
  typeof window !== 'undefined' &&
  !(
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    ? import('./components/HeroCard3D.jsx')
    : null;

const LazyHeroCard3D = lazy(
  () => hero3DModulePromise || import('./components/HeroCard3D.jsx')
);

function Hero3DIsland({ portraitSrc, stageEl }) {
  const [canMount] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!stageEl) return;
    if (ready) {
      stageEl.classList.add('is-3d-ready');
    } else {
      stageEl.classList.remove('is-3d-ready');
    }
  }, [ready, stageEl]);

  if (!canMount) return null;

  return (
    <Suspense fallback={null}>
      <LazyHeroCard3D
        portraitSrc={portraitSrc}
        onReady={() => setReady(true)}
      />
    </Suspense>
  );
}

function initStaticEnhancements() {
  const btn = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');
  const applyTheme = (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    if (btn) {
      btn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
      btn.setAttribute(
        'aria-label',
        mode === 'dark'
          ? 'Ganti ke tampilan terang'
          : 'Ganti ke tampilan gelap'
      );
    }
    if (label) {
      label.textContent = mode === 'dark' ? 'Terang' : 'Gelap';
    }
  };

  try {
    const saved = window.localStorage.getItem('er-theme');
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
    }
  } catch {
    // Ignore private mode storage errors.
  }

  if (btn) {
    btn.addEventListener('click', () => {
      const current =
        document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'dark'
          : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem('er-theme', next);
      } catch {
        // Ignore storage errors.
      }
    });
  }

  document.querySelectorAll('a[data-jump-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const tabId = link.getAttribute('data-jump-tab');
      if (!tabId) return;
      const tabBtn = document.getElementById(`jtab-${tabId}`);
      if (tabBtn) tabBtn.click();
    });
  });

  const navBarEl = document.querySelector('header.nav > .wrap.nav__bar');
  if (navBarEl) {
    import('./components/LiquidGlassNavbar.js').then(({ mountLiquidGlassBar }) => {
      mountLiquidGlassBar(navBarEl);
    });
  }

  // Hero typewriter role cycle (respects prefers-reduced-motion)
  const typingEl = document.getElementById('hero-typing-text');
  const reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typingEl && !reducedMotion) {
    const roles = [
      'Full-Stack Web Developer',
      'Web Developer',
      'Frontend Developer',
      'Backend Developer',
      'Graphic Designer',
      'IoT Enthusiast',
      'Web Application Developer',
      'Software Developer'
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const stepType = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        typingEl.textContent = current.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          window.setTimeout(stepType, 320);
        } else {
          window.setTimeout(stepType, 42);
        }
      } else {
        charIdx += 1;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          window.setTimeout(stepType, 2200);
        } else {
          window.setTimeout(stepType, 72);
        }
      }
    };
    window.setTimeout(stepType, 2000);
  }

  // Click-to-copy LinkedIn chip in Hero
  const copyBtn = document.getElementById('hero-copy-contact');
  const copyLabel = document.getElementById('hero-copy-label');
  if (copyBtn && copyLabel) {
    const originalText = copyLabel.textContent;
    let resetTimer = 0;
    copyBtn.addEventListener('click', () => {
      const val = copyBtn.getAttribute('data-copy') || '';
      if (val && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      copyLabel.textContent = 'Email tersalin!';
      copyBtn.classList.add('is-copied');
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyLabel.textContent = originalText;
        copyBtn.classList.remove('is-copied');
      }, 1800);
    });
  }

  // Fullscreen glassmorphism Lightbox modal for Project screenshots
  const lb = document.getElementById('project-lightbox');
  const lbImg = document.getElementById('project-lightbox-img');
  const lbCap = document.getElementById('project-lightbox-caption');
  const lbClose = document.getElementById('project-lightbox-close');
  if (lb && lbImg && lbCap) {
    let lastTrigger = null;
    const openLightbox = (src, title, triggerEl) => {
      lastTrigger = triggerEl || null;
      lbImg.src = src;
      lbImg.alt = title;
      lbCap.textContent = title;
      lb.hidden = false;
      window.requestAnimationFrame(() => lb.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    };
    const closeLightbox = () => {
      if (lb.hidden) return;
      lb.classList.remove('is-open');
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    };
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const title = trigger.getAttribute('data-lightbox-title') || '';
        if (src) openLightbox(src, title, trigger);
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Interactive WhatsApp Direct Form in #booking
  const waForm = document.getElementById('contact-wa-form');
  const waStatus = document.getElementById('cw-status');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (waForm.querySelector('#cw-name')?.value || '').trim();
      const contact = (waForm.querySelector('#cw-contact')?.value || '').trim();
      const category = (waForm.querySelector('#cw-category')?.value || '').trim();
      const message = (waForm.querySelector('#cw-message')?.value || '').trim();
      if (!name || !contact || !message) {
        if (waStatus) {
          waStatus.textContent = 'Mohon lengkapi Nama, Kontak, dan Detail Pesan terlebih dahulu.';
          waStatus.dataset.tone = 'err';
        }
        return;
      }
      const num = waForm.getAttribute('data-wa-number') || '62895630404274';
      const lines = [
        `Halo Egi Rivaldi, saya *${name}*.`,
        `Kontak: ${contact}`,
        category ? `Kategori: ${category}` : null,
        '',
        message
      ]
        .filter((l) => l !== null)
        .join('\n');
      const url = `https://wa.me/${num}?text=${encodeURIComponent(lines)}`;
      if (waStatus) {
        waStatus.textContent = 'Membuka WhatsApp resmi dengan pesan terstruktur...';
        waStatus.dataset.tone = 'ok';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  const aboutSectionEl = document.getElementById('prinsip');
  if (aboutSectionEl) {
    import('./components/AboutEnvelope.js').then(({ mountAboutEnvelope }) => {
      mountAboutEnvelope(aboutSectionEl);
    });
  }

  const expSectionEl = document.getElementById('experience');
  if (expSectionEl) {
    import('./components/ExperienceWheel.js').then(({ mountExperienceWheel }) => {
      mountExperienceWheel(expSectionEl);
    });
  }

  const glyphCanvas = document.getElementById('hero-glyph-canvas');
  if (glyphCanvas) {
    const heroEl = glyphCanvas.closest('section.hero');
    import('./components/GlyphBackground.jsx').then(({ mountGlyphCanvas }) => {
      mountGlyphCanvas(glyphCanvas, { hostEl: heroEl });
    });
  }

  const mountEl = document.getElementById('hero-3d-mount');
  if (mountEl) {
    const portraitSrc =
      mountEl.getAttribute('data-portrait') || 'images/egi-rivaldi.jpg';
    const stageEl = mountEl.closest('.id3d-stage');
    createRoot(mountEl).render(
      <Hero3DIsland portraitSrc={portraitSrc} stageEl={stageEl} />
    );
  }
}

const devRoot = document.getElementById('root');
if (devRoot) {
  import('./App.jsx').then(({ default: App }) => {
    createRoot(devRoot).render(<App />);
  });
} else {
  initStaticEnhancements();
}

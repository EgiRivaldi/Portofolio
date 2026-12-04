/**
 * Interactive Envelope Reveal controller for the About Me (#prinsip) section.
 * - Starts 100% pixel-centered horizontally on desktop via --env-center-dx.
 * - Opens ONLY on manual tap/click or keyboard Enter/Space.
 * - Soft scroll-down gate: prevents scrolling past About Me until the envelope is opened,
 *   while still allowing scrolling up to Home freely. Unlocks immediately once tapped.
 */
export function mountAboutEnvelope(sectionEl) {
  if (!sectionEl || sectionEl.dataset.envMounted === '1') return () => {};
  sectionEl.dataset.envMounted = '1';

  const triggerBtn = sectionEl.querySelector('#about-envelope-trigger');
  const envCol = sectionEl.querySelector('.about-env-col');
  const hintEl = sectionEl.querySelector('.env-hint');
  const wrapEl = sectionEl.querySelector('.wrap');

  const reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    sectionEl.setAttribute('data-env-state', 'open');
    if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'true');
    return () => {
      delete sectionEl.dataset.envMounted;
    };
  }

  let opened = false;
  let riseTimer = 0;
  let openTimer = 0;
  let nudgeTimer = 0;

  // Compute exact pixel shift so the closed envelope sits 100% centered in .wrap on desktop
  const syncCenterOffset = () => {
    if (!envCol || !wrapEl) return;
    if (window.innerWidth < 1024) {
      envCol.style.setProperty('--env-center-dx', '0px');
      return;
    }
    const prevTransform = envCol.style.transform;
    const prevTransition = envCol.style.transition;
    envCol.style.transition = 'none';
    envCol.style.transform = 'none';
    const wrapRect = wrapEl.getBoundingClientRect();
    const colRect = envCol.getBoundingClientRect();
    const dx = Math.round(
      wrapRect.left + wrapRect.width * 0.5 - (colRect.left + colRect.width * 0.5)
    );
    envCol.style.setProperty('--env-center-dx', `${dx}px`);
    envCol.style.transform = prevTransform;
    // Force reflow before restoring transition
    void envCol.offsetWidth;
    envCol.style.transition = prevTransition;
  };

  sectionEl.setAttribute('data-env-state', 'closed');
  if (triggerBtn) triggerBtn.setAttribute('aria-expanded', 'false');
  syncCenterOffset();

  const nudgeHint = () => {
    if (!hintEl) return;
    hintEl.classList.remove('is-nudge');
    void hintEl.offsetWidth;
    hintEl.classList.add('is-nudge');
    window.clearTimeout(nudgeTimer);
    nudgeTimer = window.setTimeout(() => {
      hintEl.classList.remove('is-nudge');
    }, 650);
  };

  const getMaxScrollY = () => {
    const rect = sectionEl.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    // Allow scrolling into About Me until it sits comfortably framed below the navbar
    return Math.max(0, Math.round(absTop - 16));
  };

  const onScrollGate = () => {
    if (opened) return;
    const maxY = getMaxScrollY();
    if (window.scrollY > maxY + 4) {
      window.scrollTo(0, maxY);
      nudgeHint();
    }
  };

  const onWheelGate = (e) => {
    if (opened) return;
    if (e.deltaY > 0) {
      const maxY = getMaxScrollY();
      if (window.scrollY >= maxY - 2) {
        e.preventDefault();
        window.scrollTo(0, maxY);
        nudgeHint();
      }
    }
  };

  const triggerOpen = () => {
    if (opened) return;
    opened = true;

    window.removeEventListener('scroll', onScrollGate);
    window.removeEventListener('wheel', onWheelGate);

    sectionEl.setAttribute('data-env-state', 'opening');
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'true');
      triggerBtn.setAttribute(
        'aria-label',
        'Amplop About Me terbuka menampilkan foto pribadi Egi Rivaldi'
      );
    }

    riseTimer = window.setTimeout(() => {
      sectionEl.setAttribute('data-env-state', 'rising');
    }, 340);

    openTimer = window.setTimeout(() => {
      sectionEl.setAttribute('data-env-state', 'open');
    }, 820);
  };

  const onTriggerClick = () => triggerOpen();
  const onTriggerKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  };

  if (triggerBtn) {
    triggerBtn.addEventListener('click', onTriggerClick);
    triggerBtn.addEventListener('keydown', onTriggerKeyDown);
  }
  window.addEventListener('scroll', onScrollGate, { passive: true });
  window.addEventListener('wheel', onWheelGate, { passive: false });
  window.addEventListener('resize', syncCenterOffset);

  return () => {
    window.clearTimeout(riseTimer);
    window.clearTimeout(openTimer);
    window.clearTimeout(nudgeTimer);
    window.removeEventListener('scroll', onScrollGate);
    window.removeEventListener('wheel', onWheelGate);
    window.removeEventListener('resize', syncCenterOffset);
    if (triggerBtn) {
      triggerBtn.removeEventListener('click', onTriggerClick);
      triggerBtn.removeEventListener('keydown', onTriggerKeyDown);
    }
    delete sectionEl.dataset.envMounted;
  };
}

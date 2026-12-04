/**
 * Portrait 5:8 Scroll-Driven 3D Experience Journey Wheel.
 * Adapted from works-wheel.tsx (ring-to-vertical-drum 3D perspective transform)
 * for portrait photography & posters (CARD_RATIO = 0.625) with Left 3D Wheel
 * and Right Storytelling, zero scroll hijacking, and idle-paused rAF.
 */

const CARD_H = 0.54;
const CARD_MAX_W = 0.27;
const CARD_RATIO = 0.625; // 5:8 portrait aspect ratio
const STEP = 38; // degrees between cards on vertical drum
const DRUM = 1.65; // drum radius in card heights
const LENS = 2.45; // perspective distance in card heights
const RING_R = 0.72; // initial circular ring radius in card heights
const BOW = 1.15; // subtle leftward wheel arc
const CULL = 1.68; // draw front + immediate neighbors cleanly
const EASE = 0.14;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (deg) => (deg * Math.PI) / 180;
const bowAt = (drumDeg, bow) => -bow * (1 - Math.cos(rad(drumDeg)));

function placeCard(ringDeg, drumDeg, ringR, drumR, bow, m) {
  return (
    `translateX(${(m * bowAt(drumDeg, bow)).toFixed(2)}px)` +
    ` rotateZ(${((1 - m) * ringDeg).toFixed(2)}deg)` +
    ` translateY(${(-(1 - m) * ringR).toFixed(2)}px)` +
    ` rotateX(${(m * drumDeg).toFixed(2)}deg)` +
    ` translateZ(${(m * drumR).toFixed(2)}px)`
  );
}

export function mountExperienceWheel(sectionEl) {
  if (!sectionEl || sectionEl.dataset.wheelMounted === '1') return () => {};
  sectionEl.dataset.wheelMounted = '1';

  const stageEl = sectionEl.querySelector('.expw-stage');
  const wheelEl = sectionEl.querySelector('.expw-wheel');
  const introEl = sectionEl.querySelector('.expw-intro');
  const rightEl = sectionEl.querySelector('.expw-story-col');
  const cards = Array.from(sectionEl.querySelectorAll('.expw-card'));
  const storyPanels = Array.from(sectionEl.querySelectorAll('.expw-story-item'));
  const dotBtns = Array.from(sectionEl.querySelectorAll('.expw-dot-btn'));
  const counterEl = sectionEl.querySelector('#expw-counter');
  const progressFillEl = sectionEl.querySelector('#expw-progress-fill');
  const prevBtn = sectionEl.querySelector('#expw-prev');
  const nextBtn = sectionEl.querySelector('#expw-next');

  const count = cards.length;
  if (!stageEl || !wheelEl || count === 0) return () => {};

  const last = count - 1;
  const reduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let turn = 0;
  let target = 0;
  let activeIdx = 0;
  let rafId = 0;
  let inView = true;
  let metrics = {
    w: 1200,
    h: 820,
    cardW: 276,
    cardH: 442,
    ringR: 318,
    ringScale: 0.44,
    drumR: 729,
    bow: 508,
    depth: 1083
  };

  const measure = () => {
    const w = stageEl.clientWidth || window.innerWidth;
    const h = stageEl.clientHeight || window.innerHeight;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = cardH * RING_R;
    const ringScale = clamp(
      (((2 * Math.PI * ringR) / count) * 0.72) / (cardW || 1),
      0.24,
      0.56
    );
    metrics = {
      w,
      h,
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS
    };

    stageEl.style.perspective = `${metrics.depth.toFixed(1)}px`;
    cards.forEach((card) => {
      card.style.width = `${metrics.cardW.toFixed(1)}px`;
      card.style.height = `${metrics.cardH.toFixed(1)}px`;
      card.style.marginLeft = `${(-metrics.cardW / 2).toFixed(1)}px`;
      card.style.marginTop = `${(-metrics.cardH / 2).toFixed(1)}px`;
    });
  };

  const setActiveChapter = (idx) => {
    activeIdx = clamp(idx, 0, last);
    storyPanels.forEach((panel, i) => {
      const isAct = i === activeIdx;
      panel.classList.toggle('is-active', isAct);
      panel.setAttribute('aria-hidden', isAct ? 'false' : 'true');
    });
    dotBtns.forEach((btn, i) => {
      const isAct = i === activeIdx;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-current', isAct ? 'step' : 'false');
    });
    cards.forEach((card, i) => {
      card.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false');
      card.classList.toggle('is-front', i === activeIdx);
    });
    if (counterEl) {
      const curStr = String(activeIdx + 1).padStart(2, '0');
      const totStr = String(count).padStart(2, '0');
      counterEl.textContent = `${curStr} / ${totStr}`;
    }
    if (progressFillEl) {
      progressFillEl.style.width = `${(((activeIdx + 1) / count) * 100).toFixed(1)}%`;
    }
    if (prevBtn) prevBtn.disabled = activeIdx === 0;
    if (nextBtn) nextBtn.disabled = activeIdx === last;
  };

  const computeScrollTarget = () => {
    if (window.innerWidth < 1024 || reduced) return;
    const rect = sectionEl.getBoundingClientRect();
    const totalScrollable = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    const scrolled = clamp(-rect.top, 0, totalScrollable);
    const progress = scrolled / totalScrollable;
    // progress 0 -> turn 0 (Ring); progress 1 -> turn = count (Chapter 06)
    target = progress * count;
    ensureLoop();
  };

  const renderWheel = () => {
    const t = turn;
    const m = clamp(t, 0, 1);
    const pos = Math.max(0, t - 1);
    const { ringR, ringScale, drumR, bow } = metrics;

    // Wheel smoothly shifts from horizontal center (50%) in ring mode to left column (27%) in drum mode
    const wheelLeftPct = lerp(50, 27, m);
    wheelEl.style.left = `${wheelLeftPct.toFixed(2)}%`;
    wheelEl.style.transform = `translateZ(${(-m * drumR).toFixed(2)}px)`;

    for (let i = 0; i < count; i++) {
      const d = i - pos;
      const drumDeg = d * STEP;
      const card = cards[i];
      card.style.transform = placeCard(
        d * (360 / count),
        drumDeg,
        ringR,
        drumR,
        bow,
        m
      );
      let op = 1;
      if (m > 0.45) {
        const absD = Math.abs(d);
        if (absD > CULL) op = 0;
        else if (absD > 1.2) op = clamp(1 - (absD - 1.2) / (CULL - 1.2), 0, 1);
      }
      card.style.opacity = op.toFixed(3);
      card.style.pointerEvents = m > 0.65 && Math.abs(d) < 0.45 ? 'auto' : 'none';
      card.style.zIndex = String(Math.round(100 - Math.abs(d) * 10));

      const face = card.firstElementChild;
      if (face) {
        face.style.transform = `scale(${lerp(ringScale, 1, m).toFixed(4)})`;
      }
    }

    if (introEl) {
      const introOp = clamp(1 - m * 1.65, 0, 1);
      introEl.style.opacity = introOp.toFixed(3);
      introEl.style.transform = `translate3d(0, ${(-m * 28).toFixed(1)}px, 0)`;
      introEl.style.pointerEvents = introOp > 0.2 ? 'auto' : 'none';
    }
    if (rightEl) {
      const rightOp = clamp((m - 0.35) / 0.65, 0, 1);
      rightEl.style.opacity = rightOp.toFixed(3);
      rightEl.style.transform = `translate3d(${((1 - rightOp) * 28).toFixed(1)}px, 0, 0)`;
      rightEl.style.pointerEvents = rightOp > 0.5 ? 'auto' : 'none';
    }

    const near = clamp(Math.round(pos), 0, last);
    if (near !== activeIdx) {
      setActiveChapter(near);
    }
  };

  const step = () => {
    rafId = 0;
    if (!inView || window.innerWidth < 1024 || reduced) return;
    const gap = target - turn;
    if (Math.abs(gap) < 0.0008) {
      turn = target;
      renderWheel();
      return;
    }
    turn += gap * EASE;
    renderWheel();
    rafId = window.requestAnimationFrame(step);
  };

  const ensureLoop = () => {
    if (!rafId && inView && window.innerWidth >= 1024 && !reduced) {
      rafId = window.requestAnimationFrame(step);
    }
  };

  const scrollToChapter = (chapterIdx) => {
    const idx = clamp(chapterIdx, 0, last);
    if (window.innerWidth < 1024 || reduced) {
      setActiveChapter(idx);
      return;
    }
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    // Chapter idx lives at turn = idx + 1 -> progress = (idx + 1) / count
    const frac = (idx + 1) / count;
    const destY = Math.round(sectionTop + frac * totalScrollable);
    window.scrollTo({ top: destY, behavior: 'smooth' });
  };

  const dotHandlers = dotBtns.map((btn, i) => {
    const fn = () => scrollToChapter(i);
    btn.addEventListener('click', fn);
    return [btn, fn];
  });

  const onPrev = () => scrollToChapter(activeIdx - 1);
  const onNext = () => scrollToChapter(activeIdx + 1);
  if (prevBtn) prevBtn.addEventListener('click', onPrev);
  if (nextBtn) nextBtn.addEventListener('click', onNext);

  const onKeyDown = (e) => {
    if (!stageEl.contains(document.activeElement)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToChapter(activeIdx + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToChapter(activeIdx - 1);
    }
  };
  stageEl.addEventListener('keydown', onKeyDown);

  let io = null;
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          inView = entries[i].isIntersecting;
          if (inView) {
            computeScrollTarget();
            ensureLoop();
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px' }
    );
    io.observe(sectionEl);
  }

  const onResize = () => {
    measure();
    computeScrollTarget();
    renderWheel();
  };

  window.addEventListener('scroll', computeScrollTarget, { passive: true });
  window.addEventListener('resize', onResize);

  // Initial layout pass
  measure();
  setActiveChapter(0);
  computeScrollTarget();
  turn = target;
  renderWheel();

  return () => {
    window.cancelAnimationFrame(rafId);
    if (io) io.disconnect();
    window.removeEventListener('scroll', computeScrollTarget);
    window.removeEventListener('resize', onResize);
    stageEl.removeEventListener('keydown', onKeyDown);
    if (prevBtn) prevBtn.removeEventListener('click', onPrev);
    if (nextBtn) nextBtn.removeEventListener('click', onNext);
    dotHandlers.forEach(([btn, fn]) => btn.removeEventListener('click', fn));
    delete sectionEl.dataset.wheelMounted;
  };
}

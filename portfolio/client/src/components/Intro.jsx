import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import IntroArt from './IntroArt.jsx';

const ONCE_PER_SESSION = false;
const EASE = 'cubic-bezier(.76, 0, .24, 1)';
const ZOOM_EASE = 'cubic-bezier(.16, 1, .3, 1)';
const ZOOM_DURATION = 1800;
const HOLD_DURATION = 600;

function resetFloorPlanAnimation() {
  const html = document.documentElement;
  html.classList.remove('floor-plan-reveal');
  void html.offsetWidth;
}

export default function Intro({ theme }) {
  const [showArt, setShowArt] = useState(false);

  useEffect(() => {
    resetFloorPlanAnimation();
    const target = document.querySelector('[data-intro-target]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!target) return;
    if (reduceMotion) {
      document.documentElement.classList.add('floor-plan-reveal');
      return;
    }
    if (ONCE_PER_SESSION && sessionStorage.getItem('intro-seen')) return;

    const introNameColor = theme === 'dark' ? '#F2E6D0' : '#5A1E2D';
    const html = document.documentElement;
    const timers = [];
    let raf = 0;
    let cancelled = false;
    let closed = false;

    const overlay = document.createElement('div');
    overlay.className = 'intro-overlay';
    overlay.style.background = 'var(--page-bg)';

    const fly = document.createElement('div');
    fly.className = 'intro-name';
    setShowArt(true);
    document.body.append(overlay, fly);
    html.classList.add('intro-active');
    window.scrollTo(0, 0);

    const close = (revealFloorPlan = true) => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      html.classList.remove('intro-active');
      if (revealFloorPlan) html.classList.add('floor-plan-reveal');
      target.classList.remove('intro-target-hidden');
      setShowArt(false);
      overlay.remove();
      fly.remove();
      if (ONCE_PER_SESSION) sessionStorage.setItem('intro-seen', '1');
    };

    overlay.addEventListener('click', () => close());

    const textBox = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect();
    };

    const run = async () => {
      if (document.fonts?.ready) await document.fonts.ready;
      if (cancelled || closed) return;

      const targetStyle = getComputedStyle(target);
      await document.fonts.load(`${targetStyle.fontWeight} ${targetStyle.fontSize} ${targetStyle.fontFamily}`);
      if (cancelled || closed) return;

      const text = target.textContent.trim();
      Object.assign(fly.style, {
        fontFamily: targetStyle.fontFamily,
        fontSize: targetStyle.fontSize,
        fontStyle: targetStyle.fontStyle,
        fontWeight: targetStyle.fontWeight,
        letterSpacing: targetStyle.letterSpacing,
        textTransform: targetStyle.textTransform,
        lineHeight: targetStyle.lineHeight,
        color: introNameColor
      });

      const letters = [...text].map((character) => {
        const letter = document.createElement('span');
        letter.className = 'intro-letter';
        letter.textContent = character;
        fly.appendChild(letter);
        return letter;
      });

      const from = textBox(fly);
      const to = textBox(target);
      if (!from.width || !from.height || !to.width || !to.height) {
        close();
        return;
      }

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const fitScale = Math.min(
        (viewportWidth * 0.92) / from.width,
        (viewportHeight * 0.36) / from.height
      );
      const zoomScale = fitScale * 4;
      const zoomX = (viewportWidth - from.width * zoomScale) / 2 - from.left * zoomScale;
      const zoomY = (viewportHeight - from.height * zoomScale) / 2 - from.top * zoomScale;
      const fitX = (viewportWidth - from.width * fitScale) / 2 - from.left * fitScale;
      const fitY = (viewportHeight - from.height * fitScale) / 2 - from.top * fitScale;
      const endX = to.left - from.left;
      const endY = to.top - from.top;
      const zoomTransform = `translate(${zoomX}px, ${zoomY}px) scale(${zoomScale})`;
      const fitTransform = `translate(${fitX}px, ${fitY}px) scale(${fitScale})`;
      const endTransform = `translate(${endX}px, ${endY}px)`;

      fly.style.transform = zoomTransform;
      target.classList.add('intro-target-hidden');

      const move = () => {
        const duration = 1150;
        fly.animate(
          [
            { transform: fitTransform, color: introNameColor },
            { transform: endTransform, color: targetStyle.color }
          ],
          { duration, easing: EASE, fill: 'forwards' }
        );

        const maxRadius = Math.hypot(viewportWidth, viewportHeight) / 2 + 40;
        const startTime = performance.now() + 280;
        const irisDuration = 880;
        const step = (now) => {
          const progress = Math.min(Math.max((now - startTime) / irisDuration, 0), 1);
          const eased = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            const revealRadius = `${eased * maxRadius}px`;
            overlay.style.setProperty('--r', revealRadius);
            document.querySelector('.ia')?.style.setProperty('--r', revealRadius);
            if (progress < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        timers.push(setTimeout(close, duration + 60));
      };

      fly.animate(
        [
          { transform: zoomTransform },
          { transform: fitTransform }
        ],
        { duration: ZOOM_DURATION, easing: ZOOM_EASE, fill: 'forwards' }
      );
      timers.push(setTimeout(move, ZOOM_DURATION + HOLD_DURATION));
    };

    run();

    return () => {
      cancelled = true;
      target.classList.remove('intro-target-hidden');
      close(false);
    };
  }, [theme]);

  return showArt ? createPortal(<IntroArt theme={theme} />, document.body) : null;
}

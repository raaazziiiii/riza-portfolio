import { useEffect } from 'react';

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

    const backgroundColor = theme === 'dark' ? '#2B1A1C' : '#F2E6D0';
    const nameColor = theme === 'dark' ? '#F2E6D0' : '#5A1E2D';
    const html = document.documentElement;
    const timers = [];
    let raf = 0;
    let cancelled = false;
    let closed = false;

    const overlay = document.createElement('div');
    overlay.className = 'intro-overlay';
    overlay.style.background = backgroundColor;

    const fly = document.createElement('div');
    fly.className = 'intro-name';
    const pendant = document.createElement('div');
    pendant.className = 'intro-pendant';
    pendant.setAttribute('aria-hidden', 'true');
    pendant.innerHTML = `
      <svg viewBox="0 0 180 230" role="presentation">
        <defs>
          <linearGradient id="pendant-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="currentColor" stop-opacity=".2" />
            <stop offset="1" stop-color="currentColor" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path class="intro-pendant__beam" d="M66 119 L114 119 L157 220 L23 220 Z" />
        <path class="intro-pendant__cord" d="M90 0 V91" />
        <path class="intro-pendant__shade" d="M55 91 Q90 70 125 91 L139 119 Q90 137 41 119 Z" />
        <path class="intro-pendant__rim" d="M41 119 Q90 137 139 119" />
        <circle class="intro-pendant__bulb" cx="90" cy="127" r="4" />
      </svg>
    `;
    document.body.append(overlay, pendant, fly);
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
      overlay.remove();
      pendant.remove();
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
      await document.fonts.load('400 24px Chango');
      if (cancelled || closed) return;

      const targetStyle = getComputedStyle(target);
      const text = target.textContent.trim();
      Object.assign(fly.style, {
        fontFamily: "'Chango', sans-serif",
        fontSize: '24px',
        fontStyle: 'normal',
        fontWeight: '400',
        letterSpacing: '0.01em',
        textTransform: 'none',
        lineHeight: '1.12',
        color: nameColor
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

      pendant.animate(
        [
          { transform: 'translateX(-50%) translateY(-115px)', opacity: 0 },
          { transform: 'translateX(-50%) translateY(0)', opacity: 1 }
        ],
        { duration: 950, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' }
      );

      const move = () => {
        const duration = 1150;
        pendant.animate(
          [
            { transform: 'translateX(-50%) translateY(0)', opacity: 1 },
            { transform: 'translateX(-50%) translateY(-145px)', opacity: 0 }
          ],
          { duration: 720, easing: 'cubic-bezier(.76, 0, .24, 1)', fill: 'forwards' }
        );
        fly.animate(
          [
            { transform: fitTransform, color: nameColor },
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
          overlay.style.setProperty('--r', `${eased * maxRadius}px`);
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

  return null;
}

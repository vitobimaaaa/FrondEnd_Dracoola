import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function animateScrollTo(targetY, duration, reducedMotion) {
    const startY = window.scrollY;
    const distance = targetY - startY;

    if (Math.abs(distance) <= 1) return () => {};
    if (reducedMotion || duration <= 0) {
        window.scrollTo(0, targetY);
        return () => {};
    }

    let rafId = null;
    let startTime = null;
    let cancelled = false;

    const stop = () => {
        cancelled = true;
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
        cleanupListeners();
    };

    const onKeyDown = (e) => {
        if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
            stop();
        }
    };

    const cleanupListeners = () => {
        window.removeEventListener('wheel', stop);
        window.removeEventListener('touchstart', stop);
        window.removeEventListener('keydown', onKeyDown);
    };

    window.addEventListener('wheel', stop, { passive: true, once: true });
    window.addEventListener('touchstart', stop, { passive: true, once: true });
    window.addEventListener('keydown', onKeyDown, { passive: true });

    const step = (timestamp) => {
        if (cancelled) return;
        if (startTime === null) startTime = timestamp;

        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        window.scrollTo(0, Math.round(startY + distance * eased));

        if (progress < 1) {
            rafId = requestAnimationFrame(step);
        } else {
            cleanupListeners();
        }
    };

    rafId = requestAnimationFrame(step);
    return stop;
}

export default function ScrollToTop() {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let cancelScroll = () => {};
        let frameId = null;

        if (hash) {
            frameId = requestAnimationFrame(() => {
                const target = document.getElementById(hash.slice(1));
                if (target) {
                    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 96);
                    const dist = Math.abs(top - window.scrollY);
                    const duration = Math.min(380, Math.max(180, Math.round(dist * 0.22)));
                    cancelScroll = animateScrollTo(top, duration, reducedMotion);
                }
            });
        } else {
            const currentY = window.scrollY;
            if (currentY > 1) {
                const duration = Math.min(340, Math.max(160, Math.round(currentY * 0.2)));
                cancelScroll = animateScrollTo(0, duration, reducedMotion);
            }
        }

        return () => {
            if (frameId !== null) cancelAnimationFrame(frameId);
            cancelScroll();
        };
    }, [pathname, hash, key]);

    return null;
}

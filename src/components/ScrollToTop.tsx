import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop:
 * - Initial mount/reload on `/` -> always clear any stale section hash and snap to top: 0 immediately.
 * - Initial mount/reload on dedicated routes without hash -> snap to top: 0 immediately.
 * - Subsequent route changes without hash -> scroll to top: 0 immediately.
 * - Post-mount intentional hash navigation (or direct deep-link on non-home routes) ->
 *   wait for target to mount, then scroll cleanly with nav-bar offset.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const isInitialMount = !hasMountedRef.current;
    hasMountedRef.current = true;

    if (isInitialMount && pathname === '/') {
      if (window.location.hash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}`,
        );
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    if (hash) {
      const id = hash.replace('#', '');
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let attempts = 0;
      const tick = () => {
        const el = document.getElementById(id);
        if (el) {
          const navHeight = 64;
          const y = el.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({
            top: y,
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        } else if (attempts++ < 20) {
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

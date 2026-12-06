import type { MouseEvent } from 'react';
import type { NavigateFunction, To } from 'react-router-dom';
import { flushSync } from 'react-dom';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Progressively enhances React Router navigation with native `document.startViewTransition`.
 * Falls back immediately to standard navigation when unsupported or reduced-motion is preferred,
 * never delaying route clicks or opening links in new tabs.
 */
export function navigateWithViewTransition(
  navigate: NavigateFunction,
  to: To,
  onAfterNavigate?: () => void,
) {
  const runNavigate = () => {
    navigate(to);
    onAfterNavigate?.();
  };

  if (typeof document === 'undefined' || prefersReducedMotion()) {
    runNavigate();
    return;
  }

  if (typeof document.startViewTransition !== 'function') {
    runNavigate();
    return;
  }

  try {
    document.startViewTransition(() => {
      flushSync(runNavigate);
    });
  } catch {
    runNavigate();
  }
}

/**
 * Click handler helper for `<Link>` elements so standard modified clicks (Cmd/Ctrl/Shift/Middle)
 * preserve browser defaults while primary clicks get progressive View Transitions.
 */
export function handleViewTransitionLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  navigate: NavigateFunction,
  to: To,
  onAfterNavigate?: () => void,
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  navigateWithViewTransition(navigate, to, onAfterNavigate);
}

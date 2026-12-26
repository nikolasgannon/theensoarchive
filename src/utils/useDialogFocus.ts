import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let scrollLockCount = 0;
let savedBodyOverflow = '';

export interface UseDialogFocusOptions {
  initialFocusSelector?: string;
  onEscape?: () => void;
  refocusKey?: string | number;
}

function isVisible(element: HTMLElement): boolean {
  const style = window.getComputedStyle(element);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  if (element.offsetParent !== null) return true;
  return (
    style.position === 'fixed' ||
    style.display === 'contents' ||
    element.getClientRects().length > 0
  );
}

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(isVisible);
}

function findInitialFocusTarget(
  container: HTMLElement,
  initialFocusSelector?: string,
): HTMLElement {
  if (initialFocusSelector) {
    const matches = Array.from(container.querySelectorAll<HTMLElement>(initialFocusSelector));
    const candidate = matches.find(
      (element) => !element.hasAttribute('disabled') && isVisible(element),
    );
    if (candidate) return candidate;
  }
  return getFocusableElements(container)[0] ?? container;
}

/**
 * Keeps keyboard focus inside an open dialog or drawer.
 *
 * While `isOpen` is true this locks background scrolling (safely ref-counted
 * for overlapping overlays), handles Escape when `onEscape` is provided, and
 * wraps Tab and Shift+Tab between the first and last visible focusable
 * elements. When the dialog opens it moves focus inside the container,
 * refocuses when `refocusKey` changes while open, and restores focus on close.
 */
export function useDialogFocus(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement | null>,
  options?: UseDialogFocusOptions,
) {
  const initialFocusSelector = options?.initialFocusSelector;
  const refocusKey = options?.refocusKey;
  const onEscapeRef = useRef(options?.onEscape);
  const initialFocusSelectorRef = useRef(initialFocusSelector);
  const prevRefocusKeyRef = useRef<string | number | undefined>(undefined);

  useEffect(() => {
    onEscapeRef.current = options?.onEscape;
  }, [options?.onEscape]);

  useEffect(() => {
    initialFocusSelectorRef.current = initialFocusSelector;
  }, [initialFocusSelector]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    if (scrollLockCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    scrollLockCount += 1;

    const frame = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      const target = findInitialFocusTarget(container, initialFocusSelectorRef.current);
      target.focus({ preventScroll: true });
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (onEscapeRef.current) {
          event.preventDefault();
          onEscapeRef.current();
        }
        return;
      }

      if (event.key !== 'Tab') return;

      const container = containerRef.current;
      if (!container) return;

      const focusable = getFocusableElements(container);
      if (focusable.length === 0) {
        event.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !container.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      scrollLockCount = Math.max(0, scrollLockCount - 1);
      if (scrollLockCount === 0) {
        document.body.style.overflow = savedBodyOverflow;
      }
      if (previouslyFocused && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, containerRef]);

  useEffect(() => {
    if (!isOpen) {
      prevRefocusKeyRef.current = undefined;
      return;
    }

    if (prevRefocusKeyRef.current === undefined || prevRefocusKeyRef.current === refocusKey) {
      prevRefocusKeyRef.current = refocusKey;
      return;
    }

    prevRefocusKeyRef.current = refocusKey;
    const frame = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      const target = findInitialFocusTarget(container, initialFocusSelectorRef.current);
      target.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, refocusKey, containerRef]);
}

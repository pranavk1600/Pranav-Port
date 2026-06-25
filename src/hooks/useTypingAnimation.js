import { useState, useEffect, useRef } from 'react';

/**
 * Returns a string that cycles through `texts`, typing and erasing each.
 * @param {string[]} texts - Array of strings to type
 * @param {number} typeSpeed - ms per character when typing
 * @param {number} deleteSpeed - ms per character when deleting
 * @param {number} pauseMs - ms to wait after fully typed before deleting
 */
export default function useTypingAnimation(texts, typeSpeed = 80, deleteSpeed = 45, pauseMs = 1800) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef(null);

  useEffect(() => {
    const current = texts[idx];

    if (!deleting && display === current) {
      timeout.current = setTimeout(() => setDeleting(true), pauseMs);
      return;
    }

    if (deleting && display === '') {
      setDeleting(false);
      setIdx((p) => (p + 1) % texts.length);
      return;
    }

    timeout.current = setTimeout(() => {
      setDisplay(deleting
        ? current.slice(0, display.length - 1)
        : current.slice(0, display.length + 1)
      );
    }, deleting ? deleteSpeed : typeSpeed);

    return () => clearTimeout(timeout.current);
  }, [display, deleting, idx, texts, typeSpeed, deleteSpeed, pauseMs]);

  return { display, isDeleting: deleting };
}

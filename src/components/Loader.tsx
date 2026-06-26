'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Remove from DOM after animation completes (420ms + 100ms exit = 520ms)
    const t = setTimeout(() => setHidden(true), 540);
    return () => clearTimeout(t);
  }, []);

  if (hidden) return null;

  return (
    <div
      className="page-loader"
      aria-hidden="true"
      role="presentation"
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.5rem',
          fontWeight: 800,
          color: 'var(--color-accent-primary)',
          marginBottom: 20,
          letterSpacing: '-0.02em',
        }}>
          ⬡ NeuralFlow
        </div>
        <div className="loader-bar" />
      </div>
    </div>
  );
}

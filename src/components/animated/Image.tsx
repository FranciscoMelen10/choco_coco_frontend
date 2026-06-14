/**
 * Image — Imagen con fade-in suave.
 *
 * Permanece invisible hasta que:
 *  1. El delay (en ms) ha pasado.
 *  2. La imagen ha terminado de cargar (onLoad).
 */

import { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  /** ms de espera antes de iniciar el fade-in. Default: 0 */
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export function Image({ src, alt, delay = 0, className, style }: ImageProps) {
  const [ready, setReady] = useState(delay === 0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const visible = ready && loaded;

  return (
    <img
      src={src}
      alt={alt}
      onLoad={() => setLoaded(true)}
      className={className}
      style={{
        opacity: visible ? 0.9 : 0,
        transition: 'opacity 0.7s ease',
        display: 'block',
        ...style,
      }}
    />
  );
}

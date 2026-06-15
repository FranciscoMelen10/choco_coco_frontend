/**
 * Ascii — ASCII art con fade-in suave.
 *
 * Renderiza el texto preformateado dentro de un <pre> con fuente monoespaciada.
 * Respeta espacios, saltos de línea y alineación del ASCII art.
 * Soporta scroll horizontal si el contenido es más ancho que el contenedor.
 *
 * Aparece con un fade-in suave tras el `delay` indicado.
 */

import { useState, useEffect } from 'react';

interface AsciiProps {
  /** Texto ASCII art a renderizar */
  art: string;
  /** ms de espera antes de iniciar el fade-in. Default: 0 */
  delay?: number;
}

export function Ascii({ art, delay = 0 }: AsciiProps) {
  const [visible, setVisible] = useState(delay === 0);

  useEffect(() => {
    if (delay === 0) return;
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <pre
      aria-label="ASCII art del Pokémon"
      style={{
        fontFamily: 'monospace',
        fontSize: '0.72rem',
        lineHeight: 1.3,
        whiteSpace: 'pre',
        overflowX: 'auto',
        margin: 0,
        padding: '0.5rem 0',
        color: 'var(--color-tui-text)',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease',
        maxWidth: '100%',
      }}
    >
      {art}
    </pre>
  );
}

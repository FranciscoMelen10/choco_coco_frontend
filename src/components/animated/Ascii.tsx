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
import { AnsiHtml } from "fancy-ansi/react";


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
    <div
      style={{
        opacity: visible ? 1 : 0,
        whiteSpace: "pre",
        fontFamily: "monospace",
        lineHeight: "1",
        letterSpacing: "0",
        display: "inline-block",
      }}
    >
      <AnsiHtml text={art} />
    </div>
  );}

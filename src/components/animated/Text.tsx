/**
 * Text — Efecto typewriter para texto progresivo.
 *
 * Cursor ▌ parpadea mientras escribe, desaparece al completar.
 * Llama a onComplete() cuando termina la animación.
 */

import { useState, useEffect, useRef } from 'react';

interface TextProps {
  text: string;
  /** Velocidad en ms por carácter. Default: 18 */
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

export function Text({ text, speed = 18, className, onComplete }: TextProps) {
  const [count, setCount] = useState(0);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  });

  useEffect(() => {
    if (!text) {
      onCompleteRef.current?.();
      return;
    }

    setCount(0);
    let i = 0;

    const timer = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) {
        clearInterval(timer);
        onCompleteRef.current?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  const isDone = count >= text.length;

  return (
    <span className={className}>
      {text.slice(0, count)}
      {!isDone && (
        <span className="text-tui-lime opacity-70 animate-pulse" aria-hidden="true">
          ▌
        </span>
      )}
    </span>
  );
}

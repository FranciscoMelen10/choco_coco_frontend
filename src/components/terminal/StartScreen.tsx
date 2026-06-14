/**
 * StartScreen — Pantalla inicial Pokémon/terminal.
 *
 * [Pokébola] → Bienvenido a / Choco Coco → Input centrado
 * Aparece con fade-in + rise suave al montar.
 */

import { useState, useEffect } from 'react';
import { Input } from './Input';

interface StartScreenProps {
  onSend: (content: string) => void;
  isLoading: boolean;
}

export function StartScreen({ onSend, isLoading }: StartScreenProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">

        <img
          src="/Choco-Coco-transparent.png"
          alt="Pokébola"
          className="select-none"
          draggable={false}
          style={{
            width: '400px',
            height: '400px',
            objectFit: 'contain',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'scale(1) translateY(0)' : 'scale(0.88) translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        />

        <div
          className="w-full"
          style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.5s ease 0.45s' }}
        >
          <Input
            onSend={onSend}
            disabled={isLoading}
            placeholder="¿Qué te gustaría saber de Pokémon?"
            showPromptSymbol={false}
          />
        </div>

      </div>
    </div>
  );
}

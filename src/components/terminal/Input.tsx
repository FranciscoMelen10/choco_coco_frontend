/**
 * Input — Campo de texto estilo terminal.
 *
 * Chat mode:   › consulta aquí_           (showPromptSymbol=true)
 * Start mode:    ¿Qué te gustaría saber?  (showPromptSymbol=false, centrado)
 *
 * Enter: enviar · Esc: limpiar
 */

import { useState, useCallback, type KeyboardEvent } from 'react';

interface InputProps {
  onSend: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
  /** Muestra el símbolo › delante del input. Default: true */
  showPromptSymbol?: boolean;
}

export function Input({
  onSend,
  disabled = false,
  placeholder = '¿En qué te puedo ayudar?',
  showPromptSymbol = true,
}: InputProps) {
  const [value, setValue] = useState('');

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  }, [value, disabled, onSend]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setValue('');
      }
    },
    [handleSend],
  );

  const isStartMode = !showPromptSymbol;

  return (
    <div className={`flex items-center py-4 ${isStartMode ? 'px-4' : 'px-6'}`}>
      {showPromptSymbol && (
        <span
          className="shrink-0 pr-3 select-none"
          style={{ color: 'var(--color-poke-red)' }}
          aria-hidden="true"
        >
          ›
        </span>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus
        autoComplete="off"
        spellCheck={false}
        aria-label="Consulta al sistema experto"
        className={[
          'flex-1 bg-transparent text-tui-text outline-none text-sm tracking-wide',
          'disabled:text-tui-muted disabled:cursor-wait',
          'placeholder:text-tui-muted',
          isStartMode ? 'text-center' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      />
    </div>
  );
}

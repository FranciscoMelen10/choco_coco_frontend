/**
 * Message — Render de un mensaje en el historial.
 *
 * assistant → izquierda  (typewriter + imagen opcional)
 * user      → derecha
 */

import { useState } from 'react';
import type { ChatMessage } from '../../models/chat.model';
import { Text } from '../animated';
import { Image } from '../animated';

interface MessageProps {
  message: ChatMessage;
}

export function Message({ message }: MessageProps) {
  const isSystem = message.role === 'assistant';
  const [textDone, setTextDone] = useState(message.skipAnimation ?? false);

  if (isSystem) {
    return (
      <div className="space-y-2">
        <p
          className="text-xs tracking-widest select-none m-0"
          style={{ color: 'var(--color-poke-red)' }}
          aria-hidden="true"
        >
          Choco Coco Expert
        </p>

        <p className="whitespace-pre-wrap break-words leading-relaxed text-sm m-0 text-tui-text">
          {!message.skipAnimation ? (
            <Text
              text={message.content}
              speed={18}
              onComplete={() => setTextDone(true)}
            />
          ) : (
            message.content
          )}
        </p>

        {message.imageUrl && textDone && (
          <div className="pt-2">
            <Image
              src={message.imageUrl}
              alt="Imagen del sistema experto"
              delay={80}
              className="max-w-sm w-full object-cover"
              style={{ borderRadius: '2px' }}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end space-y-1">
      <p
        className="text-xs tracking-widest select-none m-0"
        style={{ color: 'var(--color-tui-muted)' }}
        aria-hidden="true"
      >
        Usuario
      </p>

      <p
        className="whitespace-pre-wrap break-words leading-relaxed text-sm m-0 text-tui-text text-right"
        style={{ maxWidth: '75%' }}
      >
        {message.content}
      </p>
    </div>
  );
}

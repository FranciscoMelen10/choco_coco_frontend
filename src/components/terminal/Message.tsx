/**
 * Message -- Render de un mensaje en el historial.
 *
 * assistant -> izquierda  (typewriter + ASCII art opcional)
 * user      -> derecha
 */

import { useState } from 'react';
import type { ChatMessage } from '../../models/chat.model';
import { Ascii, Text } from '../animated';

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

        {message.ascii && textDone && (
          <div className="pt-2">
            <Ascii art={message.ascii} delay={120} />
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

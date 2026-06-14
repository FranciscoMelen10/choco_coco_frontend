/**
 * Window — Área scrollable de mensajes en modo chat.
 * Centrada en max-w-2xl.
 */

import type { RefObject } from 'react';
import type { ChatMessage } from '../../models/chat.model';
import { Message } from './Message';
import { TypingIndicator } from './TypingIndicator';

interface WindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

export function Window({ messages, isLoading, messagesEndRef }: WindowProps) {
  return (
    <div
      className="flex-1 overflow-y-auto bg-tui-bg"
      style={{ scrollbarWidth: 'thin', scrollbarColor: '#222226 transparent' }}
    >
      <div className="w-full max-w-2xl mx-auto px-6 pt-8 pb-4">
        <div className="space-y-12">
          {messages.map((message) => (
            <Message key={message.id} message={message} />
          ))}

          {isLoading && <TypingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
}

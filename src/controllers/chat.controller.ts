/**
 * useChatController — Controlador MVC del chat.
 *
 * Responsabilidades:
 *  - Estado de la conversación (messages, isLoading, hasStarted)
 *  - Comunicación con el sistema experto
 *  - Inyección del mensaje de saludo en el primer envío
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import type { RefObject } from 'react';
import type { ChatMessage } from '../models/chat.model';
import type { ExpertSystemRequest, ExpertSystemResponse } from '../models/expert-system.model';

// ─── Configuración ────────────────────────────────────────────────────────────

/**
 * TODO: Al conectar con el backend real, configurar proxy en vite.config.ts:
 *   server: { proxy: { '/api': 'http://localhost:8080' } }
 * Backend: API_HOST:API_PORT (default 0.0.0.0:8080), framework Robyn (Python).
 */
export const EXPERT_SYSTEM_API_URL = '/api/chat/message';

const SIMULATION_DELAY_MS = 3000;

// ─── Mock de imagen ───────────────────────────────────────────────────────────
/**
 * Activa/desactiva la imagen de ejemplo en la respuesta simulada.
 * Cambia a `false` para probar respuestas sin imagen.
 */
const ENABLE_MOCK_IMAGE = true;
const MOCK_IMAGE_URL =
  'https://s.france24.com/media/display/451ed2b8-eed6-11ea-afdd-005056bf87d6/w:1280/p:16x9/messi-1805.jpg';

// ─── Helpers internos ─────────────────────────────────────────────────────────

function generateId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function buildGreetingMessage(): ChatMessage {
  return {
    id: 'greeting',
    role: 'assistant',
    content: 'Bienvenido a Choco Coco. ¿Qué te gustaría saber de Pokémon?',
    createdAt: new Date(),
    skipAnimation: true, // el saludo aparece completo, sin typewriter
  };
}

// ─── Servicio de comunicación con la API ──────────────────────────────────────

/**
 * Envía una consulta al sistema experto.
 *
 * ─── ACTUAL: SIMULADO ──────────────────────────────────────────────────────
 * Devuelve una respuesta fija tras 3 segundos de espera.
 *
 * ─── TODO: Conectar con la API real ────────────────────────────────────────
 * 1. Eliminar el bloque de simulación.
 * 2. Descomentar el bloque de fetch.
 * 3. Configurar proxy en vite.config.ts.
 *
 * Endpoint: POST /api/chat/message
 * Body:     { "content": string }
 * Response: { "content": string, "properties": { "name": string, "ascii": string } | null }
 */
async function sendMessageToExpertSystem(
  _request: ExpertSystemRequest
): Promise<ExpertSystemResponse> {
  // ─── RESPUESTA SIMULADA ────────────────────────────────────────────────────
  await new Promise<void>((resolve) => setTimeout(resolve, SIMULATION_DELAY_MS));
  return {
    content: 'Estoy analizando tu consulta con el sistema experto. Más adelante esta respuesta vendrá desde la API real.',
    properties: null,
    imageUrl: ENABLE_MOCK_IMAGE ? MOCK_IMAGE_URL : undefined,
  };

  // ─── PETICIÓN REAL (descomentar al conectar con el backend) ────────────────
  // const response = await fetch(EXPERT_SYSTEM_API_URL, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(_request),
  // });
  // if (!response.ok) {
  //   throw new Error(`Error del sistema experto: ${response.status} ${response.statusText}`);
  // }
  // return response.json() as Promise<ExpertSystemResponse>;
}

// ─── Interfaz pública del controller ─────────────────────────────────────────

export interface ChatControllerState {
  messages: ChatMessage[];
  isLoading: boolean;
  hasStarted: boolean;
  sendMessage: (content: string) => Promise<void>;
  /** useRef(null) devuelve RefObject<T | null> en React 19 — null explícito evita el error de tipos */
  messagesEndRef: RefObject<HTMLDivElement | null>;
}

// ─── Hook del controller ──────────────────────────────────────────────────────

export function useChatController(): ChatControllerState {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  /** Ref para evitar closures obsoletas en sendMessage. */
  const hasStartedRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading) return;

      const userMessage: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: trimmed,
        createdAt: new Date(),
      };

      const isFirstMessage = !hasStartedRef.current;
      if (isFirstMessage) {
        hasStartedRef.current = true;
        setHasStarted(true);
        setMessages([buildGreetingMessage(), userMessage]);
      } else {
        setMessages((prev) => [...prev, userMessage]);
      }

      setIsLoading(true);

      try {
        const response = await sendMessageToExpertSystem({ content: trimmed });
        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: response.content,
          createdAt: new Date(),
          imageUrl: response.imageUrl,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        const errorMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: 'Ocurrió un error al comunicarme con el sistema experto. Intentá de nuevo.',
          createdAt: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading]
  );

  return { messages, isLoading, hasStarted, sendMessage, messagesEndRef };
}

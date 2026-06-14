/**
 * Tipos e interfaces del modelo de chat.
 * Solo texto — sin adjuntos ni voz.
 */

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: Date;
  /** URL de imagen opcional. Solo aplica a mensajes del asistente. */
  imageUrl?: string;
  /**
   * Si true, el mensaje se muestra completo sin animación typewriter.
   * Usado en el saludo inicial para que no se escriba letra por letra.
   */
  skipAnimation?: boolean;
}

/** Datos del Pokémon identificado por el sistema experto */
export interface PokemonProperty {
  name: string;
  ascii: string;
}

export interface ChatRequest {
  content: string;
}

export interface ChatResponse {
  content: string;
  properties?: PokemonProperty | null;
}

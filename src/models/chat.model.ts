/**
 * Tipos e interfaces del modelo de chat.
 * Solo texto, sin adjuntos ni voz.
 */

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: Date;
  /**
   * ASCII art opcional del Pokemon identificado por el sistema experto.
   * Solo aplica a mensajes del asistente.
   * Viene de `properties.ascii` en la respuesta de la API.
   */
  ascii?: string;
  /**
   * Si true, el mensaje se muestra completo sin animacion typewriter.
   * Usado en el saludo inicial para que no se escriba letra por letra.
   */
  skipAnimation?: boolean;
}

/** Datos del Pokemon identificado por el sistema experto */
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

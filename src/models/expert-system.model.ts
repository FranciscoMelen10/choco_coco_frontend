/**
 * Interfaces que reflejan el contrato real de la API del sistema experto.
 *
 * Endpoint: POST /api/chat/message
 * Host:     definido por API_HOST y API_PORT en el backend (default: 0.0.0.0:8080)
 * Stack:    Robyn (Python) + LlamaIndex + Ollama (qwen2.5:3b-instruct) + RAG sobre PDF Pokémon
 */

/**
 * Cuerpo de la petición a POST /api/chat/message
 * @example { "content": "¿Qué tipo es Bulbasaur?" }
 */
export interface ExpertSystemRequest {
  /** Texto de la consulta del usuario */
  content: string;
}

/**
 * Datos del Pokémon devueltos cuando el sistema experto identifica uno en la consulta.
 * Corresponde al campo `properties` de la respuesta de la API.
 */
export interface ExpertSystemPokemonProperties {
  /** Nombre del Pokémon identificado (ej. "pikachu") */
  name: string;
  /** Arte ASCII del Pokémon generado con la extensión Rust (30x30 chars) */
  ascii: string;
}

/**
 * Cuerpo de la respuesta de POST /api/chat/message
 * @example
 * {
 *   "content": "Bulbasaur es de tipo Planta/Veneno, broder...",
 *   "properties": { "name": "bulbasaur", "ascii": "..." }
 * }
 */
export interface ExpertSystemResponse {
  /** Texto generado por el LLM con el conocimiento del sistema experto */
  content: string;
  /**
   * Datos del Pokémon identificado, o null si la consulta no involucra
   * un Pokémon específico o el sistema no pudo identificarlo.
   */
  properties: ExpertSystemPokemonProperties | null;
  /**
   * URL de imagen opcional enviada por el backend.
   * Si está presente, se muestra debajo del texto de la respuesta.
   * TODO: el backend deberá incluir este campo cuando la respuesta tenga imagen.
   */
  imageUrl?: string;
}

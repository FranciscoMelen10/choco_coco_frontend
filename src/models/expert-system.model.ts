/**
 * Interfaces que reflejan el contrato real de la API del sistema experto.
 *
 * Endpoint: POST /api/chat/message
 * Host:     definido por API_HOST y API_PORT en el backend (default: 0.0.0.0:8080)
 * Stack:    Robyn (Python) + LlamaIndex + Ollama (qwen2.5:3b-instruct) + RAG sobre PDF Pokemon
 */

/**
 * Cuerpo de la peticion a POST /api/chat/message
 * @example { "content": "Que tipo es Bulbasaur?" }
 */
export interface ExpertSystemRequest {
  /** Texto de la consulta del usuario */
  content: string;
}

/**
 * Datos del Pokemon devueltos cuando el sistema experto identifica uno en la consulta.
 * Corresponde al campo `properties` de la respuesta de la API.
 */
export interface ExpertSystemPokemonProperties {
  /** Nombre del Pokemon identificado (ej. "pikachu") */
  name: string;
  /** Arte ASCII del Pokemon generado con la extension Rust (30x30 chars) */
  ascii: string;
}

/**
 * Cuerpo de la respuesta de POST /api/chat/message
 * @example con Pokemon:
 * {
 *   "content": "Bulbasaur es de tipo Planta/Veneno...",
 *   "properties": { "name": "bulbasaur", "ascii": "..." }
 * }
 * @example sin Pokemon identificado:
 * {
 *   "content": "Texto de respuesta",
 *   "properties": null
 * }
 *
 * Nota: el ASCII art viene anidado en `properties.ascii`, no como campo de nivel
 * superior. Para extraerlo a un campo plano usa mapExpertSystemResponse() en el controller.
 */
export interface ExpertSystemResponse {
  /** Texto generado por el LLM con el conocimiento del sistema experto */
  content: string;
  /**
   * Datos del Pokemon identificado, o null si la consulta no involucra
   * un Pokemon especifico o el sistema no pudo identificarlo.
   */
  properties: ExpertSystemPokemonProperties | null;
}

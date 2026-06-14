# Choco Coco Frontend — Sistema Experto Pokémon

Interfaz frontend para interactuar con **Choco Coco Expert**, un sistema experto basado en conocimiento Pokémon. Desarrollada con Vite, React y TypeScript, ofrece una experiencia de chat con estética de terminal/TUI inspirada en la paleta visual de Pokémon.


## Requisitos previos

- [pnpm](https://pnpm.io/installation) v8 o superior

```bash
pnpm -v
```

---

## Instalación

```bash
pnpm install
```

---

## Ejecución en desarrollo

```bash
pnpm dev
```

---

## Vista previa del build

```bash
pnpm preview
```

## Estructura de carpetas

```
choco_coco_frontend/
├── public/                          # Assets estáticos (servidos desde la raíz)
│   ├── Pokebola-pokeball-png-0.png  # Imagen de Pokébola usada en pantalla inicial
│   ├── Welcome choco coco.png       # Imagen de bienvenida (disponible)
│   ├── favicon.svg                  # Favicon
│   └── icons.svg                    # Iconos SVG
│
├── src/
│   ├── components/
│   │   ├── animated/                # Componentes de animación reutilizables
│   │   │   ├── Image.tsx            # Imagen con fade-in suave
│   │   │   ├── Text.tsx             # Texto con efecto typewriter
│   │   │   └── index.ts             # Barrel export
│   │   │
│   │   └── terminal/                # Componentes del chat con estética TUI
│   │       ├── Input.tsx            # Campo de texto (modo chat y pantalla inicial)
│   │       ├── Message.tsx          # Mensaje individual (usuario o asistente)
│   │       ├── Window.tsx           # Área scrollable del historial
│   │       ├── StartScreen.tsx      # Pantalla inicial con Pokébola y título
│   │       ├── TypingIndicator.tsx  # Spinner de carga CSS puro
│   │       └── index.ts             # Barrel export
│   │
│   ├── controllers/
│   │   └── chat.controller.ts       # Hook useChatController — toda la lógica del chat
│   │
│   ├── models/
│   │   ├── chat.model.ts            # Tipos: ChatMessage, ChatRole
│   │   └── expert-system.model.ts   # Tipos: ExpertSystemRequest/Response
│   │
│   ├── views/
│   │   └── ChatView.tsx             # Vista principal
│   │
│   ├── assets/                      # Assets procesados por Vite (importar como módulo)
│   ├── App.tsx                      # Raíz de la aplicación React
│   ├── main.tsx                     # Bootstrap
│   └── index.css                    # Estilos globales, tokens de diseño, paleta
│
├── components.json                  # Configuración de shadcn
├── vite.config.ts                   # Bundler + alias @
├── tsconfig.app.json                # Configuración TypeScript
└── package.json                     # Dependencias y scripts
```

---

## Arquitectura del frontend (MVC)

### Models — `src/models/`

Interfaces TypeScript sin lógica. Definen el contrato de datos.

- **`chat.model.ts`** — `ChatRole`, `ChatMessage` (`id`, `role`, `content`, `createdAt`, `imageUrl?`, `skipAnimation?`).
- **`expert-system.model.ts`** — `ExpertSystemRequest`, `ExpertSystemResponse`, `ExpertSystemPokemonProperties`.

### Controller — `src/controllers/chat.controller.ts`

Hook `useChatController()` que maneja:

- Estado: `messages`, `isLoading`, `hasStarted`.
- Envío de mensajes y comunicación con el servicio (actualmente simulado).
- Inyección del saludo inicial al primer mensaje.
- Scroll automático al mensaje más reciente.

### Views — `src/views/ChatView.tsx`

Orquesta la interfaz según `hasStarted`. Cuando es `false` muestra `StartScreen`; cuando es `true` muestra `Window` + `Input`.

### Components — `src/components/`

Componentes visuales sin lógica de negocio, divididos en dos grupos: `terminal/` para el chat y `animated/` para las animaciones.

---

## Flujo del chat

1. Se muestra `StartScreen` (Pokébola + título bicolor + input centrado).
2. El usuario escribe una consulta y presiona `Enter`.
3. `hasStarted → true`: la pantalla transiciona al modo conversación.
4. Aparece el saludo de Choco Coco Expert (sin efecto typewriter, es inmediato).
5. Aparece el mensaje del usuario alineado a la derecha.
6. Se muestra `TypingIndicator` con el spinner rojo y "analizando consulta...".
7. Tras 3 segundos (simulación), llega la respuesta del asistente.
8. La respuesta aparece con efecto typewriter, letra por letra.
9. Si la respuesta incluye `imageUrl`, la imagen aparece con fade-in al terminar el texto.

---

## Integración futura con la API real

El backend es una API Python con **Robyn** + **LlamaIndex** + **Ollama** (`qwen2.5:3b-instruct`) con RAG sobre documentación Pokémon.

**Endpoint:** `POST /api/chat/message`

```json
// Request
{ "content": "¿Qué tipo es Bulbasaur?" }

// Response
{
  "content": "Bulbasaur es de tipo Planta/Veneno...",
  "properties": { "name": "bulbasaur", "ascii": "..." }
}
```

### Pasos para activar la conexión real

**1.** En `chat.controller.ts`, eliminar el bloque de simulación y descomentar el `fetch`:

```ts
// Eliminar:
await new Promise<void>((resolve) => setTimeout(resolve, SIMULATION_DELAY_MS));
return { content: '...simulado...', properties: null };

// Descomentar:
const response = await fetch(EXPERT_SYSTEM_API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(_request),
});
if (!response.ok) throw new Error(`Error: ${response.status}`);
return response.json() as Promise<ExpertSystemResponse>;
```

**2.** Agregar proxy en `vite.config.ts`:

```ts
server: {
  proxy: {
    '/api': 'http://localhost:8080',
  },
},
```

**3.** Si el backend devuelve imagen, mapearla al campo `imageUrl` de `ExpertSystemResponse`. El componente `Message.tsx` ya está preparado para mostrarla.

---

## Componentes principales

### `terminal/StartScreen.tsx`
Pantalla inicial. Pokébola animada + título "Bienvenido a / Choco Coco" + input centrado. Desaparece al enviar el primer mensaje.

### `terminal/Window.tsx`
Área scrollable del historial. Centra el contenido en `max-w-2xl`. Muestra `TypingIndicator` mientras `isLoading` es `true`.

### `terminal/Input.tsx`
Campo de texto estilo terminal. En modo chat muestra el símbolo `›` rojo a la izquierda. En pantalla inicial el texto es centrado. `Enter` envía, `Esc` limpia.

### `terminal/Message.tsx`
Renderiza un mensaje. Los del asistente van a la izquierda con typewriter e imagen opcional. Los del usuario van a la derecha, sin animación.

### `terminal/TypingIndicator.tsx`
Spinner CSS puro con `animate-spin` de Tailwind. Sin dependencias externas.

### `animated/Text.tsx`
Efecto typewriter: muestra texto progresivamente con cursor `▌` parpadeante. Llama a `onComplete()` al finalizar.

### `animated/Image.tsx`
Imagen con fade-in suave. Espera el `delay` configurado y que la imagen haya cargado antes de mostrarse.

---

## Assets públicos

Los archivos en `public/` se sirven desde la raíz y se referencian con ruta absoluta:

```tsx
<img src="/Pokebola-pokeball-png-0.png" alt="Pokébola" />
```

| Archivo | Uso |
|---|---|
| `Pokebola-pokeball-png-0.png` | Imagen central de la pantalla inicial |
| `Welcome choco coco.png` | Asset de bienvenida (disponible para uso futuro) |
| `favicon.svg` | Favicon del navegador |
| `icons.svg` | Iconos SVG adicionales |

> Los archivos en `src/assets/` son procesados por Vite y deben importarse como módulos ES. Los de `public/` se copian tal cual al build.

---

## Estilos y paleta visual

Los tokens de diseño están definidos en `src/index.css` usando **Tailwind CSS v4** con `@theme inline`.

### Paleta Pokémon

```css
--color-poke-red:     #cc0000   /* rojo Pokébola */
--color-poke-red-dim: #7f1d1d   /* rojo oscuro */
--color-poke-white:   #f4f4f5   /* blanco terminal */
```

### Paleta TUI

```css
--color-tui-bg:     #09090b   /* fondo principal */
--color-tui-text:   #e4e4e7   /* texto principal */
--color-tui-muted:  #71717a   /* texto secundario */
--color-tui-border: #222226   /* bordes */
--color-tui-lime:   #cc0000   /* cursor typewriter */
```

### Tipografía

- **`Black Ops One`** — fuente principal (Google Fonts, cargada en `index.html`).
- **`Geist Variable`** — fuente fallback (vía `@fontsource-variable/geist`).

---

## shadcn

Instalar componentes del registro oficial:

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add input
```

Los archivos generados deben quedar en `src/components/ui/`. Verificar `components.json` si quedan en una ruta incorrecta.

> **No usar el registro `@termcn`** (`@termcn/spinner`, `@termcn/aspect-ratio`, etc.). Sus componentes están basados en `ink` (renderizador de CLI) y **no funcionan en el navegador**.

La configuración de aliases en `components.json` apunta correctamente a `src/`:

```json
{
  "aliases": {
    "components": "src/components",
    "ui": "src/components/ui",
    "utils": "src/lib/utils",
    "lib": "src/lib",
    "hooks": "src/hooks"
  }
}
```

---

## Alias de importación `@`

El alias `@` apunta a `src/`, configurado en dos lugares:

**`tsconfig.app.json`:**
```json
{ "paths": { "@/*": ["./src/*"] } }
```

**`vite.config.ts`:**
```ts
resolve: { alias: { '@': path.resolve(__dirname, './src') } }
```

Ejemplo de uso:

```ts
import { Input } from '@/components/terminal';
import { Text } from '@/components/animated';
```

---

## Buenas prácticas

- Componentes pequeños con una sola responsabilidad.
- No usar `any`. Tipar todo con interfaces de `models/`.
- No mezclar lógica de negocio con componentes visuales.
- Respetar la arquitectura MVC: modelos → `models/`, lógica → `controllers/`, UI → `components/` y `views/`.
- Verificar que compila antes de hacer push: `pnpm build`.
- No dejar imports sin usar (`noUnusedLocals` y `noUnusedParameters` activos en `tsconfig.app.json`).
- Los componentes shadcn siempre en `src/components/ui/`.

---

## Problemas comunes

**shadcn instala componentes fuera de `src/`**
Revisar que los aliases en `components.json` apunten a `src/` y no a `@/`. Si los archivos ya se generaron en una carpeta literal `@/`, moverlos manualmente a `src/components/ui/`.

**Error de alias `@` — módulo no encontrado**
Verificar que `tsconfig.app.json` tenga `"paths": { "@/*": ["./src/*"] }` y `vite.config.ts` tenga el alias `'@': path.resolve(__dirname, './src')`.

**Error `RefObject<HTMLDivElement>` vs `RefObject<HTMLDivElement | null>`**
En React 19, `useRef(null)` devuelve `RefObject<T | null>`. Tipar correctamente:
```ts
messagesEndRef: RefObject<HTMLDivElement | null>;
const messagesEndRef = useRef<HTMLDivElement | null>(null);
```

**Componentes `@termcn/...` no compilan**
Los componentes del registro `@termcn` usan `ink` y son incompatibles con Vite/React DOM. Usar el registro oficial de shadcn o implementar versiones CSS puras.

---

## Estado actual

- El frontend está implementado con chat simulado (sin conexión real al backend).
- La arquitectura y modelos están preparados para integrar la API en cuanto esté disponible.
- El diseño está enfocado en una experiencia Pokémon minimalista estilo terminal.

---

## Próximos pasos

- [ ] Conectar con la API real del sistema experto (Python/Robyn).
- [ ] Eliminar la simulación en `chat.controller.ts` y activar el `fetch`.
- [ ] Configurar el proxy en `vite.config.ts` para el backend local.
- [ ] Mapear las respuestas del backend al modelo `ExpertSystemResponse`.
- [ ] Definir si el backend enviará `imageUrl` o si se construye en el frontend a partir de `properties.name`.
- [ ] Mejorar el manejo de errores de red.
- [ ] Agregar pruebas si aplica.
- [ ] Documentar los endpoints reales cuando se integren.

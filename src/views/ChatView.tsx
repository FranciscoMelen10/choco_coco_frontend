import { useChatController } from '../controllers/chat.controller';
import { StartScreen, Window, Input } from '../components/terminal';

/**
 * ChatView — Vista principal (View en MVC).
 *
 * Gestiona dos modos según el estado del controller:
 *
 *   hasStarted = false → TerminalStartScreen (saludo centrado + prompt)
 *   hasStarted = true  → TerminalChatWindow (historial) + TerminalChatInput (abajo)
 *
 * La transición ocurre automáticamente al enviar el primer mensaje.
 *
 * ─── Integración futura con OpenTUI (TUI nativa) ────────────────────────────
 * Si en el futuro se quiere una TUI real de terminal:
 *  1. Crear src/tui-main.ts con Bun + @opentui/react
 *  2. Reutilizar useChatController() y los modelos sin cambios
 *  3. Reemplazar solo los componentes Terminal* por equivalentes de @opentui/core
 */
export function ChatView() {
  const { messages, isLoading, hasStarted, sendMessage, messagesEndRef } =
    useChatController();

  return (
    <div
      className="flex flex-col bg-tui-bg"
      style={{ height: '100dvh' }}
    >
      {!hasStarted ? (
        /* ── Pantalla inicial ── */
        <StartScreen onSend={sendMessage} isLoading={isLoading} />
      ) : (
        /* ── Modo chat ── */
        <>
          <Window
            messages={messages}
            isLoading={isLoading}
            messagesEndRef={messagesEndRef}
          />

          <div className="shrink-0 border-t border-tui-border">
            <div className="w-full max-w-2xl mx-auto">
              <Input
                onSend={sendMessage}
                disabled={isLoading}
                placeholder="¿Qué te gustaría saber de Pokémon?"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

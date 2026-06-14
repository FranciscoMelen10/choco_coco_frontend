/**
 * TypingIndicator — Indicador de carga con spinner CSS puro.
 * Sin dependencias externas.
 */

export function TypingIndicator() {
  return (
    <div
      className="space-y-2"
      role="status"
      aria-label="Choco Coco Expert está procesando tu consulta"
    >
      <p
        className="text-xs tracking-widest select-none m-0"
        style={{ color: 'var(--color-poke-red)' }}
        aria-hidden="true"
      >
        Choco Coco Expert
      </p>

      <p className="text-sm m-0 flex items-center gap-2" style={{ color: 'var(--color-tui-muted)' }}>
        <span
          className="inline-block shrink-0 rounded-full animate-spin"
          style={{
            width: '13px',
            height: '13px',
            border: '2px solid transparent',
            borderTopColor: 'var(--color-poke-red)',
            borderRightColor: 'var(--color-poke-red)',
          }}
          aria-hidden="true"
        />
        analizando consulta...
      </p>
    </div>
  );
}

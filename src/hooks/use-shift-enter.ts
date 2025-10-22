import type { KeyboardEvent } from "react"

interface UseShiftEnterOptions {
  onSubmit: () => void
  enabled?: boolean
}

/**
 * Hook para manejar Shift+Enter en inputs
 * - Enter: envía el formulario
 * - Shift+Enter: salto de línea
 */
export function useShiftEnter({ onSubmit, enabled = true }: UseShiftEnterOptions) {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!enabled) return

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      onSubmit()
    }
    // Si es Shift+Enter, dejamos que el comportamiento por defecto ocurra (salto de línea)
  }

  return { handleKeyDown }
}

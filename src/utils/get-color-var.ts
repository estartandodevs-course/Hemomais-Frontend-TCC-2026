import type { ColorToken } from '@/types'

const COLOR_VARS: Record<ColorToken, string> = {
  accent: 'var(--accent)',
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
}

export function getColorVar(color: ColorToken): string {
  return COLOR_VARS[color]
}

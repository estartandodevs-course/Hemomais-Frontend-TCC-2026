import type { ComponentProps, CSSProperties } from 'react'
import type { ColorToken } from '@/types'
import { getColorVar } from '@/utils/get-color-var'
import './styles.css'

interface ButtonProps extends ComponentProps<'button'> {
  color?: ColorToken
  variant?: 'solid' | 'outline'
}

export function Button({
  color = 'accent',
  variant = 'solid',
  type = 'button',
  style,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className="button-root"
      data-variant={variant}
      style={{ '--button-color': getColorVar(color), ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </button>
  )
}

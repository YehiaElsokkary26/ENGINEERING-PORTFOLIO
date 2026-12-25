import type { CSSProperties } from 'react'

/** Passes an accent colour to CSS as --accent. */
export const accent = (color: string) => ({ '--accent': color }) as CSSProperties

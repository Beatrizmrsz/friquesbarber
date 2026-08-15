import type { ElementType, ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  delay?: 0 | 1 | 2 | 3 | 4
  className?: string
}

export function Reveal({ children, as: Tag = 'div', delay = 0, className = '' }: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>()
  const delayClass = delay ? `reveal-delay-${delay}` : ''

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? 'is-visible' : ''} ${delayClass} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}

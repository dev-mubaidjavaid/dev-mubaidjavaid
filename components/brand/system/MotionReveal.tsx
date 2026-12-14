'use client'

import { brandMotion } from '@/lib/brand-system'
import { cn } from '@/lib/utils'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Scroll reveal — transform only.
 * Never start at opacity:0: crawlers that ignore invisible text would see an empty page.
 */
export function MotionReveal ({
  children,
  className,
  delay = 0
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn('h-full', className)}
      initial={{ y: brandMotion.revealY }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{
        duration: brandMotion.duration,
        delay,
        ease: brandMotion.ease
      }}
    >
      {children}
    </motion.div>
  )
}

export function MotionRevealIn ({
  children,
  className,
  delay = 0
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ y: brandMotion.revealY }}
      animate={{ y: 0 }}
      transition={{
        duration: brandMotion.durationSlow,
        delay,
        ease: brandMotion.ease
      }}
    >
      {children}
    </motion.div>
  )
}

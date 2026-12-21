'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
  onEnter: () => void
}

const seededValue = (index: number) => {
  const value = Math.sin(index * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

function Petal({ delay, x, size, duration, color, driftX, rotateOffset }: {
  delay: number; x: number; size: number; duration: number; color: string; driftX: number; rotateOffset: number
}) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: `${x}%`, top: -20, fontSize: size, opacity: 0 }}
      animate={{ y: ['0vh', '110vh'], rotate: [0, 360 + rotateOffset], x: [0, driftX], opacity: [0, 0.8, 0.7, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      {color}
    </motion.div>
  )
}

const PETALS = Array.from({ length: 20 }, (_, i) => {
  const seedA = seededValue(i + 7)
  const seedB = seededValue(i + 11)
  const seedC = seededValue(i + 19)
  return {
    id: i,
    delay: i * 0.6,
    x: seedA * 100,
    size: 14 + seedB * 14,

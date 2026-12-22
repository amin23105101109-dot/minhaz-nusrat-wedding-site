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
    duration: 7 + seedC * 6,
    color: ['✦', '❖', '۞', '✧', '❈'][Math.floor(seedA * 5)],
    driftX: (seedB - 0.5) * 80,
    rotateOffset: seedC * 360,
  }
})

function Particle({ delay, x, y, duration, driftY }: { delay: number; x: number; y: number; duration: number; driftY: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, background: 'radial-gradient(circle, #E8C96B, #D4A017)', opacity: 0 }}
      animate={{ opacity: [0, 0.7, 0], scale: [0.5, 1.5, 0.5], y: [0, driftY, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const PARTICLES = Array.from({ length: 30 }, (_, i) => {
  const seedA = seededValue(i + 3)
  const seedB = seededValue(i + 17)
  return {
    id: i,
    delay: i * 0.3,
    x: seedA * 100,
    y: seedB * 100,
    duration: 3 + seededValue(i + 29) * 2,
    driftY: -30 - seededValue(i + 41) * 20,
  }
})

export default function WelcomeScreen({ config, onEnter }: Props) {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    if (clicked) return
    setClicked(true)
    window.setTimeout(onEnter, 300)
  }

  return (
    <motion.div
      className="fixed inset-0 flex min-h-[100svh] flex-col items-center justify-start sm:justify-center overflow-x-hidden overflow-y-auto px-4 py-7 sm:px-6 sm:py-10"
      style={{
        background: 'linear-gradient(160deg, #092f27 0%, #104638 24%, #0b382f 52%, #06271f 78%, #041c17 100%)',
      }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Emerald background texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(212,160,23,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(212,160,23,0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 0%, rgba(212,160,23,0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(212,160,23,0.16) 0%, transparent 50%)`,
        }}
      />

      {/* Subtle mosque motif stays behind the content */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 opacity-25 z-0 pointer-events-none" aria-hidden="true">
        <svg width="150" height="92" viewBox="0 0 180 110" fill="none">
          <path d="M35 74V47c0-12 10-22 22-22h18c12 0 22 10 22 22v27M83 74V38c0-10 8-18 18-18h11c10 0 18 8 18 18v36M24 74h132" stroke="rgba(212,160,23,0.64)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M75 39c0-10 8-18 18-18s18 8 18 18v7H75v-7Z" fill="rgba(230,201,131,0.16)" stroke="rgba(212,160,23,0.7)" strokeWidth="2" />
          <path d="M57 74V52c0-8 6-14 14-14h10v36H57Z" fill="rgba(212,160,23,0.08)" />
          <path d="M111 74V52c0-8-6-14-14-14h-10v36h24Z" fill="rgba(212,160,23,0.08)" />
          <path d="M90 17v-8M78 22h24" stroke="rgba(212,160,23,0.72)" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 82h56" stroke="rgba(212,160,23,0.56)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Corner ornaments */}
      <div className="absolute top-4 left-4 text-[#E9C670] text-2xl opacity-60 select-none pointer-events-none">❧</div>
      <div className="absolute top-4 right-4 text-[#E9C670] text-2xl opacity-60 select-none pointer-events-none" style={{ transform: 'scaleX(-1)' }}>❧</div>
      <div className="absolute bottom-4 left-4 text-[#E9C670] text-2xl opacity-60 select-none pointer-events-none" style={{ transform: 'scaleY(-1)' }}>❧</div>
      <div className="absolute bottom-4 right-4 text-[#E9C670] text-2xl opacity-60 select-none pointer-events-none" style={{ transform: 'scale(-1)' }}>❧</div>

      {PARTICLES.map((p) => <Particle key={p.id} {...p} />)}
      {PETALS.map((p) => <Petal key={p.id} {...p} />)}

      <main className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center my-auto gap-0">
        {/* 1. Bismillah: first and prominent */}
        <motion.div
          className="w-full px-1 mb-4 sm:mb-5"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: 'easeOut' }}
        >
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic mx-auto max-w-full text-[#F5D98B] text-[27px] leading-[1.9] sm:text-4xl md:text-[44px] drop-shadow-[0_2px_10px_rgba(212,160,23,0.4)]"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </motion.div>

        {/* 2. Blessing and invitation line */}
        <motion.div
          className="w-full max-w-2xl px-2 mb-5 sm:mb-7"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
        >
          <p className="font-body text-[#F4E0A3] text-[11px] leading-relaxed sm:text-sm md:text-base tracking-[0.13em] sm:tracking-[0.22em] uppercase font-semibold">
            With the blessings of Almighty Allah
          </p>
          <div className="flex items-center justify-center gap-3 mt-2.5 mb-2.5" aria-hidden="true">
            <div className="w-8 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D4A017]" />
            <span className="text-[#E9C670] text-sm">✦</span>
            <div className="w-8 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D4A017]" />
          </div>
          <p className="font-body text-[#E9D7A5] text-xs leading-relaxed sm:text-sm md:text-base tracking-[0.04em] sm:tracking-[0.1em]">
            You are cordially invited to celebrate our wedding
          </p>
        </motion.div>

        {/* 3. Couple names and date */}
        <motion.div
          className="w-full max-w-2xl px-2 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.85, ease: 'easeOut' }}
        >
          <h1 className="font-body text-[#FFF4D6] text-[26px] leading-tight sm:text-3xl md:text-4xl font-semibold tracking-[0.015em] sm:tracking-[0.035em] break-words">
            {config.groom.name}
          </h1>
          <p className="font-script text-[#E9C670] text-2xl sm:text-3xl leading-none my-2 sm:my-2.5">&amp;</p>
          <h2 className="font-body text-[#FFF4D6] text-[26px] leading-tight sm:text-3xl md:text-4xl font-semibold tracking-[0.015em] sm:tracking-[0.035em] break-words">
            {config.bride.name}
          </h2>
          <p className="font-body text-[#F5D98B] text-[10px] leading-relaxed sm:text-sm tracking-[0.12em] sm:tracking-[0.2em] mt-3 uppercase">
            {config.weddingDate}
          </p>
        </motion.div>

        {/* 4. The only invitation button, at the bottom */}
        <motion.div
          className="relative flex flex-col items-center shrink-0 mb-2 sm:mb-0"
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.85, ease: [0.34, 1.2, 0.64, 1] }}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            {[180, 210, 240].map((size, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-[#D4A017] opacity-20"
                style={{ width: `min(${size}px, 68vw)`, height: `min(${size}px, 68vw)` }}
                animate={{ scale: [1, 1.06, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 2.5 + i * 0.5, delay: i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </div>

          {hovered && (
            <motion.div
              className="absolute rounded-full border-2 border-[#E8C96B] pointer-events-none"
              style={{ width: 160, height: 160 }}
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}

          <motion.button
            type="button"
            onClick={handleClick}
            whileTap={{ scale: 0.96 }}
            disabled={clicked}
            aria-label="View wedding invitation"
            className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full flex flex-col items-center justify-center select-none appearance-none p-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9C670] disabled:cursor-wait"
            style={{
              background: 'linear-gradient(145deg, rgba(212,160,23,0.18), rgba(170,120,40,0.26))',
              border: '2px solid rgba(233,198,112,0.78)',
              boxShadow: hovered
                ? '0 0 60px rgba(212,160,23,0.8), 0 0 120px rgba(212,160,23,0.4), inset 0 0 40px rgba(212,160,23,0.12)'
                : '0 0 30px rgba(212,160,23,0.5), 0 0 60px rgba(212,160,23,0.2), inset 0 0 20px rgba(212,160,23,0.08)',
            }}
            animate={{ boxShadow: [
              '0 0 30px rgba(212,160,23,0.5), 0 0 60px rgba(212,160,23,0.2)',
              '0 0 50px rgba(212,160,23,0.8), 0 0 100px rgba(212,160,23,0.4)',
              '0 0 30px rgba(212,160,23,0.5), 0 0 60px rgba(212,160,23,0.2)',
            ] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div className="absolute inset-3 rounded-full" style={{ border: '1px solid rgba(233,198,112,0.55)' }} />
            <div className="w-8 h-px bg-[#E9C670] my-2 opacity-80" />
            <span className="text-[#F8F2DF] text-sm sm:text-lg tracking-[0.2em] sm:tracking-[0.24em] font-body font-semibold">
              VIEW INVITATION
            </span>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-[#F5D98B] text-sm">☪</span>
              <span className="text-[#D62B2B] text-xl leading-none drop-shadow-[0_0_10px_rgba(214,43,43,0.6)]">♥</span>
              <span className="text-[#F5D98B] text-sm">☪</span>
            </div>
          </motion.button>
        </motion.div>
      </main>

      {/* Music indicator retained */}
      {config.musicUrl && (
        <motion.div
          className="absolute bottom-5 left-5 z-20 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#D4A017] text-lg"
            style={{ background: 'rgba(169,198,171,0.12)', border: '1px solid rgba(169,198,171,0.35)' }}
            aria-label="Music will play after entering"
            title="Music will play after you enter"
          >
            🎵
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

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
      className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden px-5 py-7"
      style={{
        background: 'linear-gradient(160deg, #092f27 0%, #104638 24%, #0b382f 52%, #06271f 78%, #041c17 100%)',
      }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Original emerald background texture */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(212,160,23,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(212,160,23,0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 50% 0%, rgba(212,160,23,0.2) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(212,160,23,0.16) 0%, transparent 50%)`,
        }}
      />

      {/* Original mosque motif */}
      <div className="absolute top-7 sm:top-10 left-1/2 -translate-x-1/2 opacity-60 z-0 pointer-events-none">
        <svg width="150" height="92" viewBox="0 0 180 110" fill="none" aria-hidden="true">
          <path d="M35 74V47c0-12 10-22 22-22h18c12 0 22 10 22 22v27M83 74V38c0-10 8-18 18-18h11c10 0 18 8 18 18v36M24 74h132" stroke="rgba(212,160,23,0.64)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M75 39c0-10 8-18 18-18s18 8 18 18v7H75v-7Z" fill="rgba(230,201,131,0.16)" stroke="rgba(212,160,23,0.7)" strokeWidth="2" />
          <path d="M57 74V52c0-8 6-14 14-14h10v36H57Z" fill="rgba(212,160,23,0.08)" />
          <path d="M111 74V52c0-8-6-14-14-14h-10v36h24Z" fill="rgba(212,160,23,0.08)" />
          <path d="M90 17v-8M78 22h24" stroke="rgba(212,160,23,0.72)" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 82h56" stroke="rgba(212,160,23,0.56)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Original corner ornaments */}
      <div className="absolute top-4 left-4 text-[#E9C670] text-2xl opacity-70 select-none">❧</div>
      <div className="absolute top-4 right-4 text-[#E9C670] text-2xl opacity-70 select-none" style={{ transform: 'scaleX(-1)' }}>❧</div>
      <div className="absolute bottom-4 left-4 text-[#E9C670] text-2xl opacity-70 select-none" style={{ transform: 'scaleY(-1)' }}>❧</div>
      <div className="absolute bottom-4 right-4 text-[#E9C670] text-2xl opacity-70 select-none" style={{ transform: 'scale(-1)' }}>❧</div>

      {PARTICLES.map((p) => <Particle key={p.id} {...p} />)}
      {PETALS.map((p) => <Petal key={p.id} {...p} />)}

      {/* Formal invitation wording */}
      <motion.div
        className="relative z-10 w-full max-w-2xl text-center mb-5 sm:mb-7 mt-3 sm:mt-0"
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: 'easeOut' }}
      >
        <p className="font-body text-[#F4E0A3] text-[11px] sm:text-sm md:text-base tracking-[0.18em] sm:tracking-[0.24em] uppercase font-semibold">
          With the blessings of Almighty Allah
        </p>
        <div className="flex items-center justify-center gap-3 mt-2 mb-2">
          <div className="w-10 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D4A017]" />
          <span className="text-[#E9C670] text-sm">✦</span>
          <div className="w-10 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D4A017]" />
        </div>
        <p className="font-body text-[#E9D7A5] text-xs sm:text-sm md:text-base tracking-[0.08em] sm:tracking-[0.12em]">
          You are cordially invited to celebrate their wedding
        </p>
      </motion.div>

      {/* Original glowing circular motif retained; typography refined */}
      <motion.div
        className="relative z-10 flex flex-col items-center shrink-0"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, duration: 0.9, ease: [0.34, 1.2, 0.64, 1] }}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[180, 210, 240].map((size, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-[#D4A017] opacity-20"
              style={{ width: size, height: size }}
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

        <motion.div
          className="relative w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full flex flex-col items-center justify-center select-none"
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
          <span
            lang="ar"
            dir="rtl"
            className="font-arabic text-[#F5D98B] text-[27px] sm:text-[30px] md:text-[32px] leading-[1.45] drop-shadow-[0_2px_8px_rgba(212,160,23,0.35)]"
          >
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <div className="w-9 h-px bg-[#E9C670] my-2 opacity-80" />
          <span className="text-[#F8F2DF] text-base sm:text-lg tracking-[0.24em] font-body font-semibold">
            WELCOME
          </span>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-[#F5D98B] text-sm">☪</span>
            <span className="text-[#D62B2B] text-xl leading-none drop-shadow-[0_0_10px_rgba(214,43,43,0.6)]">♥</span>
            <span className="text-[#F5D98B] text-sm">☪</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Couple names: full formal names, balanced and legible */}
      <motion.div
        className="relative z-10 w-full max-w-2xl text-center mt-5 sm:mt-7"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.9, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-10 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#D4A017]" />
          <span className="text-[#E9C670] text-sm">✦</span>
          <div className="w-10 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#D4A017]" />
        </div>
        <h1 className="font-body text-[#FFF4D6] text-[25px] sm:text-3xl md:text-4xl font-semibold leading-tight tracking-[0.035em]">
          {config.groom.name}
        </h1>
        <p className="font-script text-[#E9C670] text-xl sm:text-2xl md:text-3xl leading-none my-1.5">&amp;</p>
        <h2 className="font-body text-[#FFF4D6] text-[25px] sm:text-3xl md:text-4xl font-semibold leading-tight tracking-[0.035em]">
          {config.bride.name}
        </h2>
        <p className="font-body text-[#F5D98B] text-[11px] sm:text-sm tracking-[0.16em] sm:tracking-[0.2em] mt-2 uppercase">
          {config.weddingDate}
        </p>
      </motion.div>

      {/* Clear call-to-action button below the names */}
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.045, boxShadow: '0 0 32px rgba(212,160,23,0.5)' }}
        whileTap={{ scale: 0.97 }}
        disabled={clicked}
        className="relative z-20 mt-4 sm:mt-5 px-8 sm:px-10 py-2.5 sm:py-3 rounded-full border border-[#E9C670] text-[#092f27] bg-gradient-to-r from-[#E8C96B] via-[#F5DEA0] to-[#D4A017] font-body font-semibold text-xs sm:text-sm tracking-[0.16em] uppercase shadow-[0_5px_22px_rgba(212,160,23,0.25)] disabled:opacity-70"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.7 }}
        aria-label="View wedding invitation"
      >
        {clicked ? 'Opening Invitation…' : 'View Invitation'}
      </motion.button>

      {/* Music indicator retained */}
      <motion.div
        className="absolute bottom-6 left-6 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        {config.musicUrl && (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#D4A017] text-lg"
            style={{ background: 'rgba(169,198,171,0.12)', border: '1px solid rgba(169,198,171,0.35)' }}
            aria-label="Music will play after entering"
            title="Music will play after you enter"
          >
            🎵
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

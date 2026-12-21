'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
  onEnter: () => void
}

const geometricPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='76' height='76' viewBox='0 0 76 76'%3E%3Cg fill='none' stroke='%23b99a51' stroke-width='1' opacity='.78'%3E%3Cpath d='M38 1 51 14 38 27 25 14 38 1Zm0 21 16 16-16 16-16-16 16-16Zm0 27 13 13-13 13-13-13 13-13ZM1 38l13-13 13 13-13 13L1 38Zm48 0 13-13 13 13-13 13-13-13Z'/%3E%3Cpath d='M14 1v74M62 1v74M1 14h74M1 62h74M14 14l48 48M62 14 14 62' opacity='.55'/%3E%3Ccircle cx='38' cy='38' r='5'/%3E%3C/g%3E%3C/svg%3E")`

export default function WelcomeScreen({ config, onEnter }: Props) {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    if (clicked) return
    setClicked(true)
    window.setTimeout(onEnter, 250)
  }

  return (
    <motion.main
      className="fixed inset-0 z-50 overflow-hidden bg-[#f7f5ef] text-[#927344]"
      exit={{ opacity: 0, scale: 1.025 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Gold Islamic geometric border */}
      <div className="absolute inset-[clamp(12px,3.2vw,38px)] rounded-[3px]" style={{ backgroundImage: geometricPattern, backgroundSize: '76px 76px' }} />
      <div className="absolute inset-[clamp(12px,3.2vw,38px)] border border-[#c6a65d]/80 pointer-events-none" />

      {/* Warm ivory arch-shaped invitation panel */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f0d98d" />
            <stop offset=".48" stopColor="#b88a3e" />
            <stop offset="1" stopColor="#e5ca7b" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <path d="M35 650V500 Q35 455 72 432 L111 408 Q83 370 111 333 L133 303 Q99 270 117 225 L137 165 Q143 137 177 133 L265 118 Q298 76 348 91 Q365 20 500 18 Q635 20 652 91 Q702 76 735 118 L823 133 Q857 137 863 165 L883 225 Q901 270 867 303 L889 333 Q917 370 889 408 L928 432 Q965 455 965 500V650Z" fill="#8c713d" opacity=".15" filter="url(#softShadow)" transform="translate(0 5)" />
        <path d="M35 650V500 Q35 455 72 432 L111 408 Q83 370 111 333 L133 303 Q99 270 117 225 L137 165 Q143 137 177 133 L265 118 Q298 76 348 91 Q365 20 500 18 Q635 20 652 91 Q702 76 735 118 L823 133 Q857 137 863 165 L883 225 Q901 270 867 303 L889 333 Q917 370 889 408 L928 432 Q965 455 965 500V650Z" fill="#fbf9f0" stroke="url(#archGold)" strokeWidth="5" />
      </svg>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center px-5 text-center">
        <motion.div
          className="mt-[clamp(25px,6vh,58px)] flex flex-col items-center"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <p className="font-arabic text-[clamp(3.1rem,8vw,5.8rem)] leading-[1.05] text-[#d8b84f] drop-shadow-[0_2px_1px_rgba(150,112,37,.15)]" dir="rtl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <div className="mt-2 flex items-center gap-3 text-[#c5a35b]">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c5a35b]" />
            <span className="text-sm">✧</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c5a35b]" />
          </div>
        </motion.div>

        <motion.section
          className="mt-[clamp(12px,3.3vh,30px)] flex w-full max-w-3xl flex-col items-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: 'easeOut' }}
        >
          <p className="font-body text-[clamp(.92rem,2.3vw,1.55rem)] italic uppercase tracking-[.035em] text-[#94794e]">
            With the blessings of Almighty Allah
          </p>
          <p className="mt-1 font-body text-[clamp(1.05rem,2.5vw,1.7rem)] italic text-[#94794e]">
            Wedding Invitation
          </p>

          <h1 className="mt-2 font-serif-display text-[clamp(1.35rem,3.3vw,2.05rem)] font-semibold uppercase leading-tight tracking-[.015em] text-[#987443]">
            {config.groom.name}
          </h1>
          <p className="my-1 font-serif-display text-[clamp(1.25rem,2.8vw,1.8rem)] text-[#987443]">&amp;</p>
          <h2 className="font-serif-display text-[clamp(1.35rem,3.3vw,2.05rem)] font-semibold uppercase leading-tight tracking-[.015em] text-[#987443]">
            {config.bride.name}
          </h2>

          <p className="mt-3 font-body text-[clamp(.68rem,1.35vw,.88rem)] italic uppercase tracking-wide text-[#9a825e]">
            Request the honour of your presence
          </p>
          <p className="font-body text-[clamp(.65rem,1.25vw,.84rem)] italic uppercase tracking-wide text-[#9a825e]">
            to celebrate their joyous wedding celebration
          </p>

          <motion.button
            type="button"
            onClick={handleClick}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -2, scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            disabled={clicked}
            className="mt-5 rounded-full px-10 py-3.5 font-body text-base italic text-white shadow-[0_5px_16px_rgba(154,117,66,.18)] transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a9874c] disabled:cursor-wait"
            style={{ background: hovered ? 'linear-gradient(135deg,#b98d5b,#d4b083)' : 'linear-gradient(135deg,#c9a477,#d9b58a)' }}
          >
            {clicked ? 'Opening Invitation…' : 'View Invitation'}
          </motion.button>
        </motion.section>
      </div>
    </motion.main>
  )
}

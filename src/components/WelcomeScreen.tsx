'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
  onEnter: () => void
}

/**
 * Formal ivory-and-gold welcome card, proportioned to follow the supplied
 * reference while keeping the invitation copy readable on desktop and mobile.
 */
export default function WelcomeScreen({ config, onEnter }: Props) {
  const [isEntering, setIsEntering] = useState(false)

  const handleEnter = () => {
    if (isEntering) return
    setIsEntering(true)
    window.setTimeout(onEnter, 260)
  }

  return (
    <motion.main
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#f4f2eb] text-[#927344]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <div className="relative flex min-h-[100svh] w-full items-center justify-center px-3 py-7 sm:px-6 sm:py-8">
        {/* Geometric gold paper border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 inset-y-4 sm:inset-x-6 sm:inset-y-7"
          style={{
            backgroundColor: '#f8f6ed',
            backgroundImage: `
              linear-gradient(45deg, transparent 46%, rgba(190,157,91,.62) 47%, rgba(190,157,91,.62) 49%, transparent 50%),
              linear-gradient(-45deg, transparent 46%, rgba(190,157,91,.62) 47%, rgba(190,157,91,.62) 49%, transparent 50%),
              linear-gradient(0deg, transparent 48%, rgba(190,157,91,.38) 49%, rgba(190,157,91,.38) 50%, transparent 51%),
              linear-gradient(90deg, transparent 48%, rgba(190,157,91,.38) 49%, rgba(190,157,91,.38) 50%, transparent 51%)`,
            backgroundSize: '34px 34px',
            border: '1px solid rgba(190,157,91,.78)',
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 inset-y-4 sm:inset-x-6 sm:inset-y-7 bg-[radial-gradient(circle_at_17px_17px,transparent_0_5px,rgba(190,157,91,.55)_5.5px,transparent_6.5px)] [background-size:34px_34px]" />

        {/* Main invitation-shaped panel */}
        <section className="relative z-10 my-auto flex min-h-[680px] w-full max-w-[1120px] flex-col items-center justify-start overflow-hidden px-5 pb-10 pt-8 text-center sm:min-h-[720px] sm:px-12 sm:pt-10 md:px-20">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1120 820"
            preserveAspectRatio="none"
          >
            <path
              d="M18 250 L105 207 Q112 195 116 171 Q121 137 163 132 L315 111 Q345 100 365 75 Q405 20 560 20 Q715 20 755 75 Q775 100 805 111 L957 132 Q999 137 1004 171 Q1008 195 1015 207 L1102 250 L1060 286 L1090 323 L1057 354 L1090 390 L1058 426 L1090 464 L1102 485 L1102 802 Q1102 812 1092 812 L28 812 Q18 812 18 802 L18 485 L30 464 L63 426 L30 390 L63 354 L30 323 L60 286 Z"
              fill="#fbf9f1"
              stroke="#c6a45c"
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M30 253 L113 214 M1090 253 L1007 214 M30 477 L75 447 M1090 477 L1045 447"
              stroke="#d8c18b"
              strokeWidth="1.2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="relative z-10 flex w-full max-w-[760px] flex-col items-center">
            {/* Arabic calligraphy */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="mb-4 flex min-h-[104px] w-full items-center justify-center sm:mb-5 sm:min-h-[132px]"
            >
              <p
                lang="ar"
                dir="rtl"
                className="font-arabic whitespace-nowrap text-[clamp(2.55rem,8.4vw,6.2rem)] leading-[1.25] text-[#d2b24f] [text-shadow:0_1px_0_rgba(255,255,255,.8)]"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            </motion.div>

            <div className="mb-3 flex w-full items-center justify-center gap-3 sm:mb-4">
              <span className="h-px w-10 bg-[#c8aa69] sm:w-16" />
              <span className="text-[11px] text-[#c4a45e]">✦</span>
              <span className="h-px w-10 bg-[#c8aa69] sm:w-16" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="font-body text-[clamp(.78rem,2.2vw,1.25rem)] font-medium uppercase leading-relaxed tracking-[.075em] text-[#927b53]"
            >
              With the blessings of Almighty Allah
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.65 }}
              className="mt-2 font-body text-[clamp(1.1rem,3vw,1.8rem)] italic leading-tight text-[#9b8052]"
            >
              Wedding Invitation
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-5 flex w-full flex-col items-center sm:mt-6"
            >
              <h1 className="font-body max-w-full text-balance text-[clamp(1.45rem,4.2vw,2.65rem)] font-semibold uppercase leading-[1.15] tracking-[.025em] text-[#92703d]">
                {config.groom.name}
              </h1>
              <span className="my-2 font-body text-[clamp(1.35rem,3vw,1.8rem)] italic leading-none text-[#a98950] sm:my-3">&amp;</span>
              <h2 className="font-body max-w-full text-balance text-[clamp(1.4rem,4vw,2.55rem)] font-semibold uppercase leading-[1.15] tracking-[.025em] text-[#92703d]">
                {config.bride.name}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="mt-5 sm:mt-6"
            >
              <p className="font-body text-[clamp(.66rem,1.65vw,.94rem)] uppercase leading-[1.65] tracking-[.045em] text-[#9a896a]">
                Request the honour of your presence<br />
                to celebrate their joyous wedding celebration
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={handleEnter}
              disabled={isEntering}
              whileHover={{ y: -2, boxShadow: '0 10px 24px rgba(157,119,62,.24)' }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-5 inline-flex min-h-[52px] min-w-[190px] items-center justify-center rounded-full border border-[#c7a36d] bg-gradient-to-r from-[#c8a477] to-[#d5b48a] px-9 py-3 font-body text-[1.05rem] font-semibold italic text-[#fffaf0] shadow-[0_5px_14px_rgba(157,119,62,.15)] transition disabled:cursor-wait disabled:opacity-70 sm:mt-6 sm:min-h-[56px] sm:min-w-[205px]"
            >
              {isEntering ? 'Opening Invitation…' : 'View Invitation'}
            </motion.button>
          </div>
        </section>

        {config.musicUrl && (
          <div className="absolute bottom-7 left-7 z-20 text-[#b59658]" aria-label="Music will be available after entering">
            <span aria-hidden="true">♫</span>
          </div>
        )}
      </div>
    </motion.main>
  )
}

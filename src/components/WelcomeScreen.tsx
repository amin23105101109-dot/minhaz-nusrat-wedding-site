'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
  onEnter: () => void
}

/**
 * Reference-led welcome cover for the Antor & Nuri invitation.
 * Keep the cover deliberately calm: ivory paper, fine gold geometry,
 * a symmetrical ornamental arch and a single clear invitation action.
 */
export default function WelcomeScreen({ config, onEnter }: Props) {
  const [entered, setEntered] = useState(false)

  const handleEnter = () => {
    if (entered) return
    setEntered(true)
    window.setTimeout(onEnter, 250)
  }

  return (
    <motion.main
      className="fixed inset-0 z-50 overflow-hidden bg-[#f7f5ec] text-[#8f713d]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.45 }}
      aria-label="Wedding invitation welcome page"
    >
      {/* Fine Islamic geometric field and the symmetrical invitation arch. */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="welcome-islamic-grid" width="54" height="54" patternUnits="userSpaceOnUse">
            <path d="M27 1 53 27 27 53 1 27Z M27 1V53 M1 27H53 M8 8 46 46 M46 8 8 46" fill="none" stroke="#c8ad69" strokeWidth="0.8" opacity=".72" />
            <path d="M27 10 44 27 27 44 10 27Z M27 17 37 27 27 37 17 27Z" fill="none" stroke="#c8ad69" strokeWidth="0.7" opacity=".72" />
            <circle cx="27" cy="27" r="3" fill="none" stroke="#c8ad69" strokeWidth=".8" />
            <path d="M0 0 10 0 0 10ZM54 0 44 0 54 10ZM0 54 10 54 0 44ZM54 54 44 54 54 44Z" fill="none" stroke="#c8ad69" strokeWidth=".65" opacity=".7" />
          </pattern>
          <linearGradient id="welcome-gold-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b58e43" />
            <stop offset=".5" stopColor="#dfc77e" />
            <stop offset="1" stopColor="#a9843d" />
          </linearGradient>
        </defs>

        <rect x="28" y="28" width="1144" height="744" fill="none" stroke="#c5a65c" strokeWidth="1" opacity=".85" />
        <rect x="29" y="29" width="1142" height="742" fill="url(#welcome-islamic-grid)" opacity=".92" />
        {/* Warm paper arch; the path is mirrored around the centre line. */}
        <path
          d="M600 4 C535 4 485 29 456 75 C425 79 396 99 379 130 C337 121 292 130 266 159 C231 161 205 180 194 213 C180 253 195 290 220 315 L174 355 L201 388 C160 415 145 457 168 493 L119 521 C78 545 48 579 48 628 L48 800 L1152 800 L1152 628 C1152 579 1122 545 1081 521 L1032 493 C1055 457 1040 415 999 388 L1026 355 L980 315 C1005 290 1020 253 1006 213 C995 180 969 161 934 159 C908 130 863 121 821 130 C804 99 775 79 744 75 C715 29 665 4 600 4Z"
          fill="#fbfaf3"
          stroke="url(#welcome-gold-line)"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M600 15 C539 15 493 38 465 82 M600 15 C661 15 707 38 735 82"
          fill="none" stroke="#e2cd91" strokeWidth="1.4" opacity=".9"
        />
      </svg>

      {/* Content sits on a fixed, centred typographic axis. */}
      <section className="absolute inset-x-0 top-[5.5%] z-10 mx-auto flex w-[min(90%,760px)] flex-col items-center text-center sm:top-[6.5%]">
        <motion.p
          className="welcome-arabic mb-[clamp(8px,2.4vh,22px)] whitespace-nowrap text-[clamp(38px,7.5vw,94px)] leading-[1.35] text-[#d3b34f]"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.65 }}
          lang="ar"
          dir="rtl"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </motion.p>

        <motion.div
          className="flex w-full flex-col items-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
        >
          <p className="welcome-italic text-[clamp(13px,2.05vw,25px)] uppercase leading-tight tracking-[0.035em] text-[#927d55]">
            With the blessings of Almighty Allah
          </p>
          <p className="welcome-italic mt-[clamp(5px,1.1vh,11px)] text-[clamp(17px,2.6vw,31px)] italic leading-tight text-[#927d55]">
            Wedding Invitation
          </p>

          <div className="mt-[clamp(9px,1.7vh,17px)] flex w-full flex-col items-center gap-[clamp(3px,.7vh,8px)]">
            <h1 className="welcome-display max-w-full text-[clamp(22px,3.25vw,39px)] font-semibold uppercase leading-[1.08] tracking-[0.015em] text-[#94713c]">
              {config.groom.name}
            </h1>
            <span className="welcome-display text-[clamp(21px,2.9vw,34px)] leading-none text-[#94713c]">&amp;</span>
            <h2 className="welcome-display max-w-full text-[clamp(22px,3.25vw,39px)] font-semibold uppercase leading-[1.08] tracking-[0.015em] text-[#94713c]">
              {config.bride.name}
            </h2>
          </div>

          <p className="welcome-italic mt-[clamp(12px,2.1vh,21px)] text-[clamp(10px,1.45vw,16px)] uppercase leading-[1.45] tracking-[0.025em] text-[#9c8965]">
            Request the honour of your presence<br />
            to celebrate their joyous wedding celebration
          </p>

          <motion.button
            type="button"
            onClick={handleEnter}
            disabled={entered}
            whileHover={{ y: -2, boxShadow: '0 8px 22px rgba(151,112,53,.2)' }}
            whileTap={{ scale: 0.98 }}
            className="welcome-italic mt-[clamp(13px,2.2vh,22px)] inline-flex min-h-[clamp(43px,6.2vh,58px)] min-w-[clamp(155px,19vw,205px)] items-center justify-center rounded-full border border-[#c5a36c] bg-gradient-to-r from-[#c6a477] to-[#d5b58a] px-8 text-[clamp(14px,1.65vw,18px)] font-semibold italic text-[#fffaf0] shadow-[0_4px_12px_rgba(151,112,53,.12)] transition disabled:cursor-default"
            aria-label="View wedding invitation"
          >
            {entered ? 'Opening Invitation…' : 'View Invitation'}
          </motion.button>
        </motion.div>
      </section>

      <style jsx>{`
        .welcome-arabic {
          font-family: 'Scheherazade New', 'Noto Naskh Arabic', serif;
          font-weight: 700;
          text-shadow: 0 1px 0 rgba(255,255,255,.7);
        }
        .welcome-display {
          font-family: 'Playfair Display', 'Cormorant Garamond', Georgia, serif;
        }
        .welcome-italic {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        @media (max-width: 520px) {
          section { top: 8% !important; }
          .welcome-arabic { margin-bottom: 1.2vh; }
        }
        @media (max-height: 620px) {
          section { top: 2.5% !important; }
          .welcome-arabic { font-size: clamp(34px, 6.5vw, 68px); margin-bottom: 4px; }
          .welcome-italic { line-height: 1.1; }
        }
      `}</style>
    </motion.main>
  )
}

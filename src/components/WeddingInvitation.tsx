'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
}

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, delay, ease: 'easeOut' },
  }
}


export default function WeddingInvitation({ config }: Props) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-16 islamic-pattern-bg"
    >
      <div className="w-full max-w-2xl mx-auto">
        {/* Main Card */}
        <motion.div
          className="invitation-card rounded-3xl overflow-hidden relative"
          initial={{ opacity: 0, scale: 0.92, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {/* Top border ornament */}
          <div className="h-1.5 w-full" style={{background: 'linear-gradient(90deg, transparent, #D4A017, #E8C96B, #D4A017, transparent)'}} />

          <div className="px-8 md:px-12 py-12">
            {/* Header */}
            <motion.div className="text-center mb-8" {...fadeUp(0.1)}>
              <p className="font-body text-[#C6A75A] tracking-[0.35em] text-xs uppercase mb-3">
                بِسْمِ اللہِ الرَّحْمٰنِ الرَّحِيم
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="h-px flex-1" style={{background: 'linear-gradient(90deg, transparent, #7A9C78)'}} />
                <span className="text-[#7A9C78] text-xl">✦</span>
                <div className="h-px flex-1" style={{background: 'linear-gradient(90deg, #7A9C78, transparent)'}} />
              </div>
            </motion.div>

            {/* Couple names */}
            <motion.div className="text-center mb-8" {...fadeUp(0.2)}>
              <h1 className="font-script text-[#D7BC77] text-5xl md:text-6xl leading-tight mb-1">
                {config.groom.name}
              </h1>
              <motion.div
                className="flex items-center justify-center gap-4 my-4"
                {...fadeUp(0.3)}
              >
                <div className="h-px w-12" style={{background:'linear-gradient(90deg,transparent,#7A9C78)'}} />
                <span className="font-script text-[#C6A75A] text-3xl">&amp;</span>
                <div className="h-px w-12" style={{background:'linear-gradient(90deg,#7A9C78,transparent)'}} />
              </motion.div>
              <h1 className="font-script text-[#D7BC77] text-5xl md:text-6xl leading-tight">
                {config.bride.name}
              </h1>
            </motion.div>

            {/* Family details - no personal photos */}
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-center" {...fadeUp(0.4)}>
              <div className="rounded-2xl p-4" style={{background:'rgba(212,175,55,0.08)',border:'1px solid rgba(212,175,55,0.28)'}}>
                <p className="font-serif-display text-[#C6A75A] text-lg mb-2">Groom's Family</p>
                <p className="font-body text-[#F3EBD7] text-base">Son of {config.groom.father}</p>
                <p className="font-body text-[#F3EBD7] text-base">& {config.groom.mother}</p>
              </div>
              <div className="rounded-2xl p-4" style={{background:'rgba(212,175,55,0.08)',border:'1px solid rgba(212,175,55,0.28)'}}>
                <p className="font-serif-display text-[#C6A75A] text-lg mb-2">Bride's Family</p>
                <p className="font-body text-[#F3EBD7] text-base">Daughter of {config.bride.father}</p>
                <p className="font-body text-[#F3EBD7] text-base">& {config.bride.mother}</p>
              </div>
            </motion.div>

            {/* Divider */}
            <motion.div className="gold-divider" {...fadeUp(0.7)}>
              <span className="text-[#C6A75A] text-sm tracking-widest font-body uppercase">
                ✦ آپ کو دعوت ہے ✦
              </span>
            </motion.div>

            {/* Invitation text */}
            <motion.p
              className="text-center font-body text-[#F3EBD7] text-lg leading-relaxed mb-8"
              {...fadeUp(0.6)}
            >
              {config.message}
            </motion.p>

            <motion.div className="rounded-2xl p-5 mb-6 text-center" style={{background:'rgba(212,175,55,0.08)',border:'1px solid rgba(212,175,55,0.28)'}} {...fadeUp(0.65)}>
              <p className="font-serif-display text-[#D7BC77] text-xl mb-2">Wedding Ceremony</p>
              <p className="font-body text-[#F3EBD7]">{config.weddingDate} · {config.weddingTime}</p>
              <p className="font-body text-[#F3EBD7]">Telinagar, Brahmanbaria Sadar, Brahmanbaria</p>
              <div className="my-4 h-px" style={{background:'linear-gradient(90deg,transparent,#C6A75A,transparent)'}} />
              <p className="font-serif-display text-[#D7BC77] text-xl mb-2">Wedding Reception</p>
              <p className="font-body text-[#F3EBD7]">{config.receptionDate} · {config.receptionTime}</p>
              <p className="font-body text-[#F3EBD7]">Mohonpur, Brahmanbaria Sadar, Brahmanbaria</p>
            </motion.div>

            {/* Wedding message */}
            <motion.div className="text-center" {...fadeUp(0.75)}>
              <div className="gold-divider mb-6">
                <span className="text-[#7A9C78] text-sm">✦</span>
              </div>
              <p className="font-body italic text-[#F3EBD7] text-base leading-relaxed px-2">
                &ldquo;{config.message}&rdquo;
              </p>
            </motion.div>
          </div>

          {/* Bottom border ornament */}
          <div className="h-1.5 w-full" style={{background: 'linear-gradient(90deg, transparent, #D4A017, #E8C96B, #D4A017, transparent)'}} />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <p className="font-body text-[#D5C69F] text-sm tracking-widest uppercase mb-2">Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[#D4A017] text-lg"
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

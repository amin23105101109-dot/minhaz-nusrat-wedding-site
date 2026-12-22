
'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  config: WeddingConfig
}

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.75, delay, ease: 'easeOut' as const },
})

export default function WeddingInvitation({ config }: Props) {
  return (
    <section className="invitation-paper relative overflow-hidden px-4 py-16 md:py-24">
      <div className="invitation-flower invitation-flower-left" aria-hidden="true">
        ❀
      </div>
      <div className="invitation-flower invitation-flower-right" aria-hidden="true">
        ❀
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-3xl text-center"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <motion.p
          {...reveal(0.1)}
          className="font-arabic text-4xl leading-relaxed text-[#294b3c] md:text-5xl"
        >
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </motion.p>

        <motion.p
          {...reveal(0.2)}
          className="mt-1 font-body text-sm italic leading-relaxed text-[#8b8170] md:text-base"
        >
          In the name of Allah,
          <br />
          the Most Gracious, the Most Merciful
        </motion.p>

        <div className="ornamental-divider mx-auto my-8">
          <span>❧</span>
        </div>

        <motion.p
          {...reveal(0.25)}
          className="mx-auto max-w-xl font-body text-xl leading-relaxed text-[#4d5145] md:text-2xl"
        >
          With the blessings of Almighty Allah,
          <br className="hidden sm:block" />
          we warmly invite you and your family to celebrate the wedding of
        </motion.p>

        <motion.div {...reveal(0.35)} className="mt-12">
          <p className="section-eyebrow">The Groom</p>

          <h1 className="couple-name mt-2">
            {config.groom.name}
          </h1>

          <p className="mt-3 font-body text-base leading-relaxed text-[#827968] md:text-lg">
            Son of {config.groom.father}
            <br />
            &amp; {config.groom.mother}
          </p>
        </motion.div>

        <motion.div
          {...reveal(0.45)}
          className="my-7 flex items-center justify-center gap-4 font-body text-xl italic text-[#a18b62]"
        >
          <span className="h-px w-12 bg-[#b69d6a]" />
          with
          <span className="h-px w-12 bg-[#b69d6a]" />
        </motion.div>

        <motion.div {...reveal(0.55)}>
          <p className="section-eyebrow">The Bride</p>

          <h2 className="couple-name mt-2">
            {config.bride.name}
          </h2>

          <p className="mt-3 font-body text-base leading-relaxed text-[#827968] md:text-lg">
            Daughter of {config.bride.father}
            <br />
            &amp; {config.bride.mother}
          </p>
        </motion.div>

        <motion.div
          {...reveal(0.65)}
          className="mt-12 border-y border-[#c9b98f]/70 py-6"
        >
          <p className="section-eyebrow mb-3">
            Together with their families
          </p>

          <p className="font-body text-lg leading-relaxed text-[#5c604f] md:text-xl">
            Request the pleasure of your company
            <br />
            and your heartfelt duas on their special occasions.
          </p>
        </motion.div>

        <div className="mosque-illustration mx-auto mt-12" aria-hidden="true">
          <svg
            viewBox="0 0 520 150"
            role="img"
            className="w-full"
            fill="none"
          >
            <path
              d="M30 139H490M75 139V80H445V139M115 80V56H405V80M195 56C195 26 226 8 260 2C294 8 325 26 325 56V80H195V56Z"
              stroke="#a88f60"
              strokeWidth="2"
            />
            <path
              d="M222 139V105C222 80 239 66 260 66C281 66 298 80 298 105V139M130 139V106C130 88 142 78 155 78C168 78 180 88 180 106V139M340 139V106C340 88 352 78 365 78C378 78 390 88 390 106V139"
              fill="#dce1d2"
              stroke="#78917a"
              strokeWidth="2"
            />
            <path
              d="M260 2V-5M254 -1H266"
              stroke="#a88f60"
              strokeWidth="2"
            />
            <path
              d="M10 139L25 80L40 139M480 139L495 80L510 139"
              stroke="#78917a"
              strokeWidth="3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}

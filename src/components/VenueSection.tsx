
'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props {
  venue: WeddingConfig['venue']
}

export default function VenueSection({ venue }: Props) {
  const mapsUrl = venue.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.address)}`

  return (
    <section className="bg-[#f5f1e7] px-5 py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-body text-xs uppercase tracking-[0.35em] text-[#8a795d]">
          We look forward to welcoming you
        </p>

        <h2 className="mt-4 font-serif-display text-4xl text-[#294b3c] md:text-5xl">
          Find Our Venues
        </h2>

        <div className="my-7 flex items-center justify-center gap-4">
          <span className="h-px w-16 bg-[#b69d6a]" />
          <span className="text-xl text-[#a18b62]">❧</span>
          <span className="h-px w-16 bg-[#b69d6a]" />
        </div>

        <div className="rounded-2xl border border-[#c9b98f] bg-white/70 p-7 shadow-sm md:p-10">
          <p className="font-serif-display text-2xl text-[#294b3c]">
            Wedding & Reception Venues
          </p>

          <p className="mt-5 font-body text-lg leading-relaxed text-[#6c6658]">
            {venue.address}
          </p>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#294b3c] px-8 py-3 font-body text-sm uppercase tracking-[0.15em] text-white transition hover:bg-[#42634e]"
          >
            Open Google Maps ↗
          </a>
        </div>
      </motion.div>
    </section>
  )
}

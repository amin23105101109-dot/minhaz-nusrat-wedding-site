'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

interface Props { venue: WeddingConfig['venue'] }

export default function VenueSection({ venue }: Props) {
  return (
    <div className="max-w-2xl mx-auto px-4">
      <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="font-body text-[#D7BC77] tracking-[0.35em] text-xs uppercase mb-3">With the blessings of Allah</p>
        <h2 className="font-serif-display text-3xl md:text-4xl text-[#F3EBD7] mb-3">Location Details</h2>
        <p className="font-body text-[#D5C69F] leading-relaxed">{venue.address}</p>
        {venue.googleMapsUrl ? <a href={venue.googleMapsUrl} target="_blank" rel="noreferrer" className="wedding-btn inline-flex mt-6">Open Google Maps</a> : <p className="mt-5 text-sm text-[#D7BC77]">Google Maps directions will be added soon.</p>}
      </motion.div>
    </div>
  )
}


'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Props {
  targetDate: string
  title?: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTime(target: string): TimeLeft {
  const difference = new Date(target).getTime() - Date.now()
  const remaining = Math.max(0, difference)

  return {
    days: Math.floor(remaining / (1000 * 60 * 60 * 24)),
    hours: Math.floor((remaining / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((remaining / (1000 * 60)) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  }
}

export default function Countdown({
  targetDate,
  title = 'Counting the moments',
}: Props) {
  const [time, setTime] = useState<TimeLeft>(() =>
    calculateTime(targetDate)
  )

  useEffect(() => {
    const update = () => setTime(calculateTime(targetDate))

    update()
    const timer = window.setInterval(update, 1000)

    return () => window.clearInterval(timer)
  }, [targetDate])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ]

  return (
    <section className="countdown-paper px-4 py-16 md:py-20">
      <motion.div
        className="mx-auto max-w-4xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-eyebrow">
          The big day is approaching
        </p>

        <h2 className="mt-3 font-serif-display text-3xl text-[#294b3c] md:text-5xl">
          {title}
        </h2>

        <div className="ornamental-divider mx-auto my-7">
          <span>❧</span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-5">
          {units.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="countdown-unit"
            >
              <span className="font-serif-display text-3xl text-[#294b3c] sm:text-5xl md:text-6xl">
                {String(unit.value).padStart(2, '0')}
              </span>

              <span className="mt-2 block text-[9px] uppercase tracking-[0.16em] text-[#817866] sm:text-xs sm:tracking-[0.25em]">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {time.days === 0 &&
          time.hours === 0 &&
          time.minutes === 0 &&
          time.seconds === 0 && (
            <p className="mt-8 font-serif-display text-xl italic text-[#78917a]">
              The special moment has arrived!
            </p>
          )}
      </motion.div>
    </section>
  )
}

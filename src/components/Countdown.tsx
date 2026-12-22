
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Props {
  weddingDateTime: string
  title?: string
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function getTimeLeft(target: string): TimeLeft {
  const diff = new Date(target).getTime() - Date.now()
  const remaining = Math.max(0, diff)

  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
    isPast: diff <= 0,
  }
}

export default function Countdown({
  weddingDateTime,
  title = 'The Big Day',
}: Props) {
  const [time, setTime] = useState(() => getTimeLeft(weddingDateTime))

  useEffect(() => {
    const update = () => setTime(getTimeLeft(weddingDateTime))
    update()
    const timer = window.setInterval(update, 1000)
    return () => window.clearInterval(timer)
  }, [weddingDateTime])

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ]

  return (
    <section className="countdown-paper px-4 py-16 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="section-eyebrow">Counting Down To</p>

        <h2 className="mt-3 font-serif-display text-3xl text-[#294b3c] md:text-5xl">
          {title}
        </h2>

        <div className="ornamental-divider mx-auto my-7">
          <span>❧</span>
        </div>

        {time.isPast ? (
          <p className="font-serif-display text-2xl text-[#294b3c]">
            The special day has arrived!
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-5">
            {units.map((unit) => (
              <div key={unit.label} className="countdown-unit">
                <span className="font-serif-display text-3xl text-[#294b3c] sm:text-5xl">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-2 block text-[9px] uppercase tracking-widest text-[#817866] sm:text-xs">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

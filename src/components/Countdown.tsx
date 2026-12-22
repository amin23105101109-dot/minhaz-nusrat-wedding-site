
'use client'

import { useEffect, useState } from 'react'

interface Props {
  weddingDateTime: string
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

export default function Countdown({ weddingDateTime }: Props) {
  const [time, setTime] = useState(() =>
    getTimeLeft(weddingDateTime)
  )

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
    <div className="mt-5">
      {time.isPast ? (
        <p className="font-serif-display text-lg italic text-[#d8c89d]">
          The special day has arrived!
        </p>
      ) : (
        <div className="mx-auto grid max-w-sm grid-cols-4 gap-2">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-lg border border-[#cbb98c]/50 bg-white/5 px-1 py-3"
            >
              <span className="block font-serif-display text-2xl text-[#f8f1df] sm:text-3xl">
                {String(unit.value).padStart(2, '0')}
              </span>

              <span className="mt-1 block text-[8px] uppercase tracking-wider text-[#d8c89d] sm:text-[10px]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

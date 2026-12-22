
'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

type Event = WeddingConfig['events'][number]

interface Props {
  events: Event[]
}

function calendarUrl(event: Event) {
  const dateMatch = event.date.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/)

  if (!dateMatch) return '#'

  const [, day, monthName, year] = dateMatch
  const month = new Date(`${monthName} 1, ${year}`).getMonth()

  const [hourText, minuteText] = event.time
    .replace(/\s?(AM|PM)/i, '')
    .split(':')

  let hour = Number(hourText)
  const isPm = /PM/i.test(event.time)

  if (isPm && hour < 12) hour += 12
  if (!isPm && hour === 12) hour = 0

  // Bangladesh time: UTC+6
  const start = new Date(
    Date.UTC(
      Number(year),
      month,
      Number(day),
      hour - 6,
      Number(minuteText || 0)
    )
  )

  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)

  const format = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')

  const details = encodeURIComponent(
    event.description || 'Join us and bless the couple with your duas.'
  )

  const location = encodeURIComponent(
    `${event.location}, ${event.address}`
  )

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.name)}&dates=${format(start)}/${format(end)}&details=${details}&location=${location}`
}

export default function EventTimeline({ events }: Props) {
  return (
    <section className="event-panel relative mx-auto max-w-5xl p-6 md:p-10">
      <div className="event-panel-inner">

        <div className="mb-9 text-center">
          <p className="section-eyebrow text-[#d8c89d]">
            An afternoon of celebration
          </p>

          <h2 className="mt-3 font-serif-display text-4xl text-[#fbf4e4] md:text-5xl">
            Wedding Celebrations
          </h2>

          <div className="ornamental-divider ornamental-divider-dark mx-auto mt-6">
            <span>❧</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {events.map((event, index) => {
            const mapsUrl =
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${event.location}, ${event.address}`
              )}`

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12
                }}
                className="event-detail-card text-center"
              >

                <p className="section-eyebrow text-[#cbb98c]">
                  {index === 0
                    ? 'First celebration'
                    : 'The celebration continues'}
                </p>

                <h3 className="mt-3 font-serif-display text-2xl text-[#fff8e9] md:text-3xl">
                  {event.name}
                </h3>

                <p className="mt-5 text-xs uppercase tracking-[0.28em] text-[#cbb98c]">
                  {event.date.split(' ').slice(-2).join(' ')}
                </p>

                <div className="my-2 flex items-center justify-center gap-3">
                  <span className="h-px w-12 bg-[#9e936c]" />

                  <span className="font-serif-display text-5xl text-[#e8d8ad]">
                    {event.date.match(/\b\d{1,2}\b/)?.[0] || ''}
                  </span>

                  <span className="h-px w-12 bg-[#9e936c]" />
                </div>

                <p className="text-xs uppercase tracking-[0.2em] text-[#cbb98c]">
                  {event.time}
                </p>

                <div className="mx-auto my-6 h-px max-w-[180px] bg-[#8d886b]/70" />

                <p className="section-eyebrow text-[#cbb98c]">
                  The venue
                </p>

                <p className="mt-3 font-serif-display text-xl text-[#fff8e9]">
                  {event.location}
                </p>

                <p className="mt-1 font-body text-base text-[#e5dcc6]">
                  {event.address}
                </p>

                <p className="mt-3 font-body text-sm italic text-[#cfc5ad]">
                  {event.description}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="event-outline-button"
                  >
                    View location ↗
                  </a>

                  <a
                    href={calendarUrl(event)}
                    target="_blank"
                    rel="noreferrer"
                    className="event-outline-button"
                  >
                    Add to calendar +
                  </a>

                </div>

              </motion.article>
            )
          })}

        </div>
      </div>
    </section>
  )
}

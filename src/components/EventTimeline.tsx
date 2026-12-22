
'use client'

import { motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'
import Countdown from './Countdown'

type Event = WeddingConfig['events'][number]

interface Props {
  events: Event[]
  weddingDateTime: string
  receptionDateTime: string
}

function calendarUrl(event: Event) {
  const match = event.date.match(
    /(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/
  )

  if (!match) return '#'

  const [, day, monthName, year] = match
  const month = new Date(`${monthName} 1, ${year}`).getMonth()

  const timeMatch = event.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i)
  if (!timeMatch) return '#'

  let hour = Number(timeMatch[1])
  const minute = Number(timeMatch[2])
  const isPm = timeMatch[3].toUpperCase() === 'PM'

  if (isPm && hour < 12) hour += 12
  if (!isPm && hour === 12) hour = 0

  const start = new Date(
    Date.UTC(
      Number(year),
      month,
      Number(day),
      hour - 6,
      minute
    )
  )

  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000)

  const format = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')

  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(event.name)}` +
    `&dates=${format(start)}/${format(end)}` +
    `&details=${encodeURIComponent(event.description)}` +
    `&location=${encodeURIComponent(`${event.location}, ${event.address}`)}`
  )
}

export default function EventTimeline({
  events,
  weddingDateTime,
  receptionDateTime,
}: Props) {
  return (
    <section className="event-panel relative mx-auto max-w-5xl p-5 md:p-10">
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
            const isReception = event.name
              .toLowerCase()
              .includes('reception')

            const targetDate = isReception
              ? receptionDateTime
              : weddingDateTime

            const mapsUrl =
              `https://www.google.com/maps/search/?api=1&query=` +
              encodeURIComponent(`${event.location}, ${event.address}`)

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className="event-detail-card text-center"
              >
                <p className="section-eyebrow text-[#cbb98c]">
                  {isReception ? 'The celebration continues' : 'First celebration'}
                </p>

                <h3 className="mt-3 font-serif-display text-2xl text-[#fff8e9] md:text-3xl">
                  {event.name}
                </h3>

                <p className="mt-5 font-serif-display text-2xl font-semibold tracking-wide text-[#e8d8ad] sm:text-3xl md:text-4xl">
                  {event.date}
                </p>

                <p className="mt-2 font-serif-display text-2xl text-[#e8d8ad]">
                  {event.time}
                </p>

                {/* Countdown directly below the event date */}
                <Countdown weddingDateTime={targetDate} />

                <div className="mx-auto my-6 h-px max-w-[180px] bg-[#8d886b]/70" />

                <p className="section-eyebrow text-[#cbb98c]">
                  The Venue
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


'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function RSVPForm() {
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('1')
  const [attending, setAttending] = useState('yes')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          guests: Number(guests),
          attending: attending === 'yes',
          message,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Could not submit your reply.')
      }

      setStatus('Thank you! Your reply has been received. ❤️')
      setName('')
      setGuests('1')
      setAttending('yes')
      setMessage('')
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="rsvp" className="bg-[#f7f4eb] px-5 py-16 md:py-24">
      <motion.div
        className="mx-auto max-w-2xl"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="text-center">
          <p className="section-eyebrow">We would love to hear from you</p>

          <h2 className="mt-3 font-serif-display text-4xl text-[#294b3c] md:text-5xl">
            Kindly Reply
          </h2>

          <div className="ornamental-divider mx-auto my-6">
            <span>❧</span>
          </div>

          <p className="font-body text-base leading-relaxed text-[#77705f]">
            Please let us know whether you can join our special celebrations.
            Your wishes and duas mean a lot to us.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6 rounded-2xl border border-[#c9b98f] bg-white/70 p-6 shadow-sm md:p-10"
        >
          <div>
            <label
              htmlFor="rsvp-name"
              className="mb-2 block font-body text-sm text-[#294b3c]"
            >
              Your Name *
            </label>

            <input
              id="rsvp-name"
              type="text"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-[#d8cfbb] bg-white px-4 py-3 text-[#294b3c] outline-none focus:border-[#78917a]"
            />
          </div>

          <div>
            <label
              htmlFor="rsvp-guests"
              className="mb-2 block font-body text-sm text-[#294b3c]"
            >
              Number of Guests
            </label>

            <select
              id="rsvp-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full rounded-lg border border-[#d8cfbb] bg-white px-4 py-3 text-[#294b3c] outline-none focus:border-[#78917a]"
            >
              {[1, 2, 3, 4, 5, 6].map((number) => (
                <option key={number} value={number}>
                  {number} {number === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-3 font-body text-sm text-[#294b3c]">
              Will you be joining us? *
            </legend>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#c9b98f] p-3 text-sm text-[#294b3c]">
                <input
                  type="radio"
                  name="attendance"
                  value="yes"
                  checked={attending === 'yes'}
                  onChange={() => setAttending('yes')}
                />
                Joyfully Accept
              </label>

              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#c9b98f] p-3 text-sm text-[#294b3c]">
                <input
                  type="radio"
                  name="attendance"
                  value="no"
                  checked={attending === 'no'}
                  onChange={() => setAttending('no')}
                />
                Regretfully Decline
              </label>
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="rsvp-message"
              className="mb-2 block font-body text-sm text-[#294b3c]"
            >
              Your Message (Optional)
            </label>

            <textarea
              id="rsvp-message"
              rows={4}
              maxLength={500}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your wishes and duas..."
              className="w-full resize-none rounded-lg border border-[#d8cfbb] bg-white px-4 py-3 text-[#294b3c] outline-none focus:border-[#78917a]"
            />
          </div>

          {status && (
            <p
              role="status"
              className="rounded-lg bg-[#e8eee5] p-3 text-center text-sm text-[#294b3c]"
            >
              {status}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#294b3c] px-6 py-4 font-body text-sm uppercase tracking-[0.18em] text-white transition hover:bg-[#42634e] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Sending...' : 'Send My Reply'}
          </button>
        </form>
      </motion.div>
    </section>
  )
}

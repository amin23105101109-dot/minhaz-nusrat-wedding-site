
'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'

import WelcomeScreen from './WelcomeScreen'
import OpeningAnimation from './OpeningAnimation'
import WeddingInvitation from './WeddingInvitation'
import EventTimeline from './EventTimeline'
import ShareButton from './ShareButton'
import MusicPlayer from './MusicPlayer'
import FloralDivider from './FloralDivider'
import RSVPForm from './RSVPForm'

type Stage = 'welcome' | 'opening' | 'invitation'

interface Props {
  config: WeddingConfig
}

export default function WeddingPage({ config }: Props) {
  const [activeConfig, setActiveConfig] = useState<WeddingConfig>(config)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(
        'wedding-invitation-config-v1'
      )

      if (saved) {
        setActiveConfig({
          ...config,
          ...JSON.parse(saved),
        } as WeddingConfig)
      }
    } catch (error) {
      console.error('Could not load saved wedding settings', error)
    }
  }, [config])

  const [stage, setStage] = useState<Stage>('welcome')
  const [musicStarted, setMusicStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleWelcomeClick = () => {
    setStage('opening')

    if (activeConfig.musicUrl && !musicStarted) {
      setMusicStarted(true)
    }
  }

  const handleOpeningComplete = () => {
    setStage('invitation')
  }

  return (
    <main className="min-h-screen overflow-x-hidden">
      <AnimatePresence mode="wait">
        {stage === 'welcome' && (
          <WelcomeScreen
            key="welcome"
            config={activeConfig}
            onEnter={handleWelcomeClick}
          />
        )}

        {stage === 'opening' && (
          <OpeningAnimation
            key="opening"
            onComplete={handleOpeningComplete}
          />
        )}
      </AnimatePresence>

      {stage === 'invitation' && (
        <div
          className="relative"
          style={{
            backgroundColor: activeConfig.theme.background,
            '--wedding-background': activeConfig.theme.background,
          } as React.CSSProperties}
        >
          {activeConfig.musicUrl && (
            <MusicPlayer
              musicUrl={activeConfig.musicUrl}
              title={activeConfig.musicTitle}
              autoPlay={musicStarted}
              audioRef={audioRef}
            />
          )}

          <ShareButton config={activeConfig} />

          {/* Main Invitation */}
          <section id="invitation">
            <WeddingInvitation config={activeConfig} />
          </section>

          <FloralDivider />

          {/* Wedding Events */}
          <section id="events" className="section-padding">
            <EventTimeline
            events={activeConfig.events}
            weddingDateTime={activeConfig.weddingDateTime}
            receptionDateTime={activeConfig.receptionDateTime}
            />
          </section>

          <FloralDivider />


          <FloralDivider />

          {/* Dua Section */}
          <section className="bg-[#f7f4eb] px-5 py-16 text-center md:py-20">
            <motion.div
              className="mx-auto max-w-3xl"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-eyebrow">
                A Prayer for Our New Beginning
              </p>

              <h2 className="mt-4 font-serif-display text-4xl text-[#294b3c] md:text-5xl">
                A Lifetime of Love & Barakah
              </h2>

              <div className="ornamental-divider mx-auto my-7">
                <span>❧</span>
              </div>

              <p className="font-arabic text-3xl leading-loose text-[#294b3c] md:text-4xl">
                بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
              </p>

              <p className="mx-auto mt-5 max-w-2xl font-body text-lg italic leading-relaxed text-[#716a5a]">
                May Allah bless you both, shower His blessings upon you,
                and unite you in goodness.
              </p>

              
              <p className="mx-auto mt-7 max-w-3xl px-4 font-body text-base leading-8 text-[#77705f] md:text-lg">
                As we begin this beautiful journey of love and togetherness,
                we would be truly honored to have you join us in celebrating
                our special day. Your presence would make our happiness even
                more meaningful, and your heartfelt prayers and blessings
                would be a cherished part of our new beginning. We warmly
                invite you and your family to share this joyous occasion
                with us as we begin a lifetime together, InshaAllah.
              </p>


              <p className="mt-7 font-serif-display text-2xl text-[#78917a]">
                Ameen.
              </p>
            </motion.div>
          </section>

          {/* Hosts Section */}
          <section className="bg-[#e9e8dc] px-5 py-14 text-center">
            <div className="mx-auto max-w-2xl">
              <p className="section-eyebrow">
                With the blessings of our families
              </p>

              <h2 className="mt-4 font-serif-display text-4xl text-[#294b3c]">
                Hosted By
              </h2>

              <div className="ornamental-divider mx-auto my-6">
                <span>❧</span>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="section-eyebrow">Groom's Family</p>
                  <h3 className="mt-3 font-serif-display text-2xl text-[#294b3c]">
                    {activeConfig.groom.father}
                  </h3>
                  <p className="mt-1 font-body text-[#716a5a]">
                    & {activeConfig.groom.mother}
                  </p>
                </div>

                <div>
                  <p className="section-eyebrow">Bride's Family</p>
                  <h3 className="mt-3 font-serif-display text-2xl text-[#294b3c]">
                    {activeConfig.bride.father}
                  </h3>
                  <p className="mt-1 font-body text-[#716a5a]">
                    & {activeConfig.bride.mother}
                  </p>
                </div>
              </div>

              <p className="mt-8 font-body text-sm text-[#716a5a]">
                For any information, please contact
              </p>

              <a
                href={`tel:${activeConfig.contactNumber}`}
                className="mt-2 inline-block font-serif-display text-xl text-[#294b3c] underline underline-offset-4"
              >
                {activeConfig.contactNumber}
              </a>
            </div>
          </section>

          <FloralDivider />

          {/* RSVP Form */}
          <section id="rsvp">
            <RSVPForm />
          </section>

          {/* Footer */}
          <footer className="bg-[#173e31] px-5 py-12 text-center">
            <p className="font-script text-4xl text-[#e5d3a7]">
              {activeConfig.groom.shortName} & {activeConfig.bride.shortName}
            </p>

            <p className="mt-3 font-body text-sm uppercase tracking-widest text-[#e5dcc6]">
              {activeConfig.weddingDate} · {activeConfig.receptionDate}
            </p>

            <div className="mx-auto mt-6 h-px w-24 bg-[#b69d6a]" />

            <p className="mt-5 font-body text-sm italic text-[#e5dcc6]">
              May Allah bless this union with love, mercy and barakah.
            </p>

            <p className="mt-3 font-body text-xs text-[#cbb98c]">
              With love, Antor & Nuri
            </p>
          </footer>
        </div>
      )}
    </main>
  )
}

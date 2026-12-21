'use client'

import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { WeddingConfig } from '@/config/wedding'
import WelcomeScreen from './WelcomeScreen'
import OpeningAnimation from './OpeningAnimation'
import WeddingInvitation from './WeddingInvitation'
import Countdown from './Countdown'
import EventTimeline from './EventTimeline'
import VenueSection from './VenueSection'
import QRGenerator from './QRGenerator'
import ShareButton from './ShareButton'
import MusicPlayer from './MusicPlayer'
import FloralDivider from './FloralDivider'

type Stage = 'welcome' | 'opening' | 'invitation'

interface Props {
  config: WeddingConfig
}

export default function WeddingPage({ config }: Props) {
  const [activeConfig, setActiveConfig] = useState<WeddingConfig>(config)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('wedding-invitation-config-v1')
      if (saved) setActiveConfig({ ...config, ...JSON.parse(saved) } as WeddingConfig)
    } catch (error) {
      console.error('Could not load saved wedding settings', error)
    }
  }, [config])

  const [stage, setStage] = useState<Stage>('welcome')
  const [musicStarted, setMusicStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handleWelcomeClick = () => {
    setStage('opening')
    // Start music on user interaction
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
        <div className="relative islamic-pattern-bg" style={{ backgroundColor: activeConfig.theme.background, '--wedding-background': activeConfig.theme.background } as React.CSSProperties}>
          {/* Music Player - floating */}
          {activeConfig.musicUrl && (
            <MusicPlayer
              musicUrl={activeConfig.musicUrl}
              title={activeConfig.musicTitle}
              autoPlay={musicStarted}
              audioRef={audioRef}
            />
          )}

          {/* Share Button - floating */}
          <ShareButton config={activeConfig} />

          {/* Main Invitation Card */}
          <section id="invitation">
            <WeddingInvitation config={activeConfig} />
          </section>

          {/* Countdown */}
          <section id="countdown" className="section-padding islamic-section-bg">
            <Countdown weddingDateTime={activeConfig.weddingDateTime} title="Wedding Ceremony" />
          </section>

          <section className="section-padding islamic-section-bg">
            <Countdown weddingDateTime={activeConfig.receptionDateTime} title="Wedding Reception" />
          </section>

          <FloralDivider />

          {/* Events Timeline */}
          <section id="events" className="section-padding">
            <EventTimeline events={activeConfig.events} />
          </section>

          <FloralDivider />

          {/* Venue */}
          <section id="venue" className="section-padding islamic-section-bg">
            <VenueSection venue={activeConfig.venue} />
          </section>

          <FloralDivider />

          {/* QR Code */}
          <section id="qr" className="section-padding">
            <QRGenerator url={activeConfig.invitationUrl} config={activeConfig} />
          </section>

          {/* Footer */}
          <footer className="text-center py-12 px-4">
            <p className="font-script text-4xl gold-text mb-2">
              {activeConfig.groom.shortName} & {activeConfig.bride.shortName}
            </p>
            <p className="font-body text-sm text-[#8B7355] tracking-widest uppercase">
              {activeConfig.weddingDate} · {activeConfig.receptionDate}
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-px" style={{background: 'linear-gradient(90deg, transparent, #D4A017, transparent)'}} />
            </div>
            <p className="font-body text-xs text-[#D5C69F] mt-4">May Allah bless this union with love, mercy and barakah</p><p className="font-body text-sm text-[#D7BC77] mt-3">Contact: {activeConfig.contactNumber}</p>
          </footer>
        </div>
      )}
    </main>
  )
}

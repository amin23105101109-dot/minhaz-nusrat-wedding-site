'use client'

import { ChangeEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { weddingConfig, type WeddingConfig } from '@/config/wedding'

const STORAGE_KEY = 'wedding-invitation-config-v1'

function Field({ label, value, onChange, placeholder, type = 'text', multiline = false }: {
  label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string; multiline?: boolean
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-emerald-950">{label}</span>
      {multiline ? <textarea className="admin-field min-h-24" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /> : <input className="admin-field" type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />}
    </label>
  )
}

export default function AdminPanel() {
  const [form, setForm] = useState<WeddingConfig>(weddingConfig)
  const [status, setStatus] = useState('')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setForm({ ...weddingConfig, ...JSON.parse(saved) } as WeddingConfig)
    } catch (error) { console.error('Unable to load saved settings', error) }
    setLoaded(true)
  }, [])

  const update = (path: string, value: string) => {
    setForm((current) => {
      const next = structuredClone(current) as any
      const keys = path.split('.')
      let target = next
      for (const key of keys.slice(0, -1)) target = target[key]
      target[keys[keys.length - 1]] = value
      return next
    })
    setStatus('')
  }

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
      setStatus('Saved in this browser. Open the invitation preview to see your changes.')
    } catch { setStatus('Could not save. Use hosted image links instead of very large image data.') }
  }

  const reset = () => {
    if (!window.confirm('Reset all fields to the original demo information?')) return
    localStorage.removeItem(STORAGE_KEY)
    setForm(weddingConfig)
    setStatus('Restored the original demo information.')
  }

  const exportSettings = () => {
    const blob = new Blob([JSON.stringify(form, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'wedding-settings.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const importSettings = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        setForm({ ...weddingConfig, ...JSON.parse(String(reader.result)) } as WeddingConfig)
        setStatus('Settings imported. Click Save Changes to keep them in this browser.')
      } catch { setStatus('This file is not a valid wedding settings JSON file.') }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  if (!loaded) return <main className="min-h-screen bg-emerald-950 p-8 text-white">Loading admin panel…</main>

  return (
    <main className="min-h-screen bg-[#f4f5ee] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 rounded-3xl bg-gradient-to-r from-[#073b30] to-[#145a45] p-6 text-white shadow-xl md:p-8">
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-amber-200">Wedding Website Manager</p>
          <h1 className="font-serif-display text-3xl font-semibold md:text-4xl">Your Invitation Admin</h1>
          <p className="mt-2 max-w-2xl text-sm text-emerald-50/90">Update your wedding details below. No coding required. Save your changes, then preview your invitation.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-emerald-950">View Invitation ↗</Link>
            <button onClick={save} className="rounded-full border border-amber-200 bg-amber-300 px-5 py-2.5 text-sm font-bold text-emerald-950">Save Changes</button>
          </div>
        </header>

        {status && <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{status}</div>}

        <div className="grid gap-5 md:grid-cols-2">
          <section className="admin-card"><h2 className="admin-heading">01 · Couple Information</h2><div className="space-y-4">
            <Field label="Groom full name" value={form.groom.name} onChange={(v) => update('groom.name', v)} />
            <Field label="Groom short name" value={form.groom.shortName} onChange={(v) => update('groom.shortName', v)} />
            <Field label="Bride full name" value={form.bride.name} onChange={(v) => update('bride.name', v)} />
            <Field label="Bride short name" value={form.bride.shortName} onChange={(v) => update('bride.shortName', v)} />
          </div></section>

          <section className="admin-card"><h2 className="admin-heading">02 · Wedding Date & Time</h2><div className="space-y-4">
            <Field label="Date and time (for countdown)" type="datetime-local" value={form.weddingDateTime.slice(0, 16)} onChange={(v) => update('weddingDateTime', v)} />
            <Field label="Date shown on invitation" value={form.weddingDate} onChange={(v) => update('weddingDate', v)} placeholder="Friday, 8 January 2027" />
            <Field label="Day" value={form.weddingDay} onChange={(v) => update('weddingDay', v)} placeholder="Friday" />
            <Field label="Time" value={form.weddingTime} onChange={(v) => update('weddingTime', v)} placeholder="1:00 PM" />
          </div></section>

          <section className="admin-card md:col-span-2"><h2 className="admin-heading">03 · Venue Details</h2><div className="grid gap-4 md:grid-cols-2">
            <Field label="Venue name" value={form.venue.name} onChange={(v) => update('venue.name', v)} />
            <Field label="Venue address" value={form.venue.address} onChange={(v) => update('venue.address', v)} />
            <Field label="Google Maps link" value={form.venue.googleMapsUrl} onChange={(v) => update('venue.googleMapsUrl', v)} />
            <Field label="Venue image URL" value={form.venue.image} onChange={(v) => update('venue.image', v)} />
          </div></section>

          <section className="admin-card md:col-span-2"><h2 className="admin-heading">04 · Invitation Message</h2><Field label="Main invitation message" value={form.message} onChange={(v) => update('message', v)} multiline /></section>

          <section className="admin-card"><h2 className="admin-heading">05 · Couple Photos</h2><div className="space-y-4">
            <Field label="Groom photo URL" value={form.photos.groom} onChange={(v) => update('photos.groom', v)} />
            <Field label="Bride photo URL" value={form.photos.bride} onChange={(v) => update('photos.bride', v)} />
            <Field label="Couple photo URL" value={form.photos.couple} onChange={(v) => update('photos.couple', v)} />
          </div></section>

          <section className="admin-card md:col-span-2"><h2 className="admin-heading">06 · Gallery Photos</h2><p className="mb-4 text-sm text-slate-500">Paste a direct image URL for each gallery photo. Use publicly accessible image links.</p><div className="grid gap-4 md:grid-cols-2">{form.gallery.map((photo, index) => <div key={photo.id} className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3"><p className="mb-2 text-sm font-semibold text-emerald-950">Gallery image {index + 1}</p><div className="space-y-3"><Field label="Image URL" value={photo.src} onChange={(v) => update(`gallery.${index}.src`, v)} /><Field label="Thumbnail URL" value={photo.thumb} onChange={(v) => update(`gallery.${index}.thumb`, v)} /><Field label="Image description" value={photo.alt} onChange={(v) => update(`gallery.${index}.alt`, v)} /></div></div>)}</div></section>

          <section className="admin-card"><h2 className="admin-heading">07 · Website Theme</h2><div className="space-y-4">
            <Field label="Primary colour (hex)" value={form.theme.primary} onChange={(v) => update('theme.primary', v)} />
            <Field label="Secondary colour (hex)" value={form.theme.secondary} onChange={(v) => update('theme.secondary', v)} />
            <Field label="Page background colour (hex)" value={form.theme.background} onChange={(v) => update('theme.background', v)} />
            <Field label="Accent colour (hex)" value={form.theme.accent} onChange={(v) => update('theme.accent', v)} />
          </div></section>

          <section className="admin-card md:col-span-2"><h2 className="admin-heading">08 · Event Timeline</h2><p className="mb-4 text-sm text-slate-500">Edit the event cards shown on your invitation.</p><div className="space-y-5">
            {form.events.map((event, index) => <div key={event.id} className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4"><h3 className="mb-3 font-semibold text-emerald-950">Event {index + 1}</h3><div className="grid gap-3 md:grid-cols-2">
              <Field label="Event name" value={event.name} onChange={(v) => update(`events.${index}.name`, v)} />
              <Field label="Icon / emoji" value={event.icon} onChange={(v) => update(`events.${index}.icon`, v)} />
              <Field label="Date" value={event.date} onChange={(v) => update(`events.${index}.date`, v)} />
              <Field label="Time" value={event.time} onChange={(v) => update(`events.${index}.time`, v)} />
              <Field label="Location" value={event.location} onChange={(v) => update(`events.${index}.location`, v)} />
              <Field label="Address" value={event.address} onChange={(v) => update(`events.${index}.address`, v)} />
              <div className="md:col-span-2"><Field label="Description" value={event.description} onChange={(v) => update(`events.${index}.description`, v)} /></div>
            </div></div>)}
          </div></section>

          <section className="admin-card md:col-span-2"><h2 className="admin-heading">09 · Invitation Link & Music</h2><div className="grid gap-4 md:grid-cols-2">
            <Field label="Public invitation URL" value={form.invitationUrl} onChange={(v) => update('invitationUrl', v)} />
            <Field label="Invitation page slug" value={form.slug} onChange={(v) => update('slug', v)} />
            <Field label="Music URL (MP3 link; optional)" value={form.musicUrl} onChange={(v) => update('musicUrl', v)} />
            <Field label="Music title" value={form.musicTitle} onChange={(v) => update('musicTitle', v)} />
          </div></section>
        </div>

        <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950"><strong>Important:</strong> This version saves settings in this browser only. It is useful for editing and previewing on your computer, but it does not publish changes to visitors on the live website. Publishing for everyone requires a secure database and hosting connection. Export Settings keeps a backup of your details.</section>
        <div className="mt-6 flex flex-wrap gap-3 pb-10">
          <button onClick={save} className="rounded-full bg-emerald-900 px-6 py-3 font-semibold text-white shadow">Save Changes</button>
          <button onClick={exportSettings} className="rounded-full border border-emerald-900 px-6 py-3 font-semibold text-emerald-950">Export Settings</button>
          <label className="cursor-pointer rounded-full border border-emerald-900 px-6 py-3 font-semibold text-emerald-950">Import Settings<input type="file" accept="application/json" className="hidden" onChange={importSettings} /></label>
          <button onClick={reset} className="rounded-full border border-red-200 px-6 py-3 font-semibold text-red-700">Reset Demo Data</button>
        </div>
      </div>
    </main>
  )
}

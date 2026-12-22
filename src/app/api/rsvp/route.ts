
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { name, guests, attending, message } = body

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      name.length > 100
    ) {
      return NextResponse.json(
        { error: 'Please enter a valid name.' },
        { status: 400 }
      )
    }

    if (
      !Number.isInteger(guests) ||
      guests < 1 ||
      guests > 6
    ) {
      return NextResponse.json(
        { error: 'Invalid guest count.' },
        { status: 400 }
      )
    }

    if (typeof attending !== 'boolean') {
      return NextResponse.json(
        { error: 'Please select your attendance.' },
        { status: 400 }
      )
    }

    if (
      typeof message !== 'string' ||
      message.length > 500
    ) {
      return NextResponse.json(
        { error: 'Message is too long.' },
        { status: 400 }
      )
    }

    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: 'RSVP service is not configured yet.' },
        { status: 503 }
      )
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/rsvp`,
      {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name: name.trim(),
          guests,
          attending,
          message: message.trim() || null,
        }),
        cache: 'no-store',
      }
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Unable to save your reply. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}

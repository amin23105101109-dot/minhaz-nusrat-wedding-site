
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


import { NextResponse } from 'next/server'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[char]
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, attending, message } = body

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      name.trim().length > 100
    ) {
      return NextResponse.json(
        { error: 'Please enter a valid name.' },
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

    const cleanName = name.trim()
    const cleanMessage = message.trim()

    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: 'RSVP service is not configured yet.' },
        { status: 503 }
      )
    }

    // Save RSVP to Supabase
    const dbResponse = await fetch(
      `${supabaseUrl}/rest/v1/rsvp`,
      {
        method: 'POST',
        headers: {
          apikey: supabaseKey,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name: cleanName,
          guests: 1,
          attending,
          message: cleanMessage || null,
        }),
        cache: 'no-store',
      }
    )

    if (!dbResponse.ok) {
      console.error('Supabase RSVP save failed:', await dbResponse.text())

      return NextResponse.json(
        { error: 'Unable to save your reply. Please try again.' },
        { status: 500 }
      )
    }

    // Send email notification
    const apiKey = process.env.RESEND_API_KEY
    const fromEmail = process.env.RESEND_FROM_EMAIL
    const recipient = process.env.RSVP_NOTIFICATION_EMAIL

    if (!apiKey || !fromEmail || !recipient) {
      console.error('RSVP email configuration is incomplete.')

      return NextResponse.json(
        { success: true, emailSent: false },
        { status: 201 }
      )
    }

    const safeName = escapeHtml(cleanName)
    const safeMessage = escapeHtml(cleanMessage || 'No message provided.')

    const attendanceText = attending
      ? 'Joyfully Accept'
      : 'Regretfully Decline'

    const emailResponse = await fetch(
      'https://api.resend.com/emails',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          subject: 'New Wedding RSVP – Antor & Nuri',
          text: [
            'New Wedding RSVP',
            '',
            `Guest Name: ${cleanName}`,
            `Attendance: ${attendanceText}`,
            `Message: ${cleanMessage || 'No message provided.'}`,
          ].join('\n'),
          html: `
            <div style="font-family: Georgia, serif; color: #294b3c; padding: 24px;">
              <h2>New Wedding RSVP</h2>
              <p><strong>Guest Name:</strong> ${safeName}</p>
              <p><strong>Attendance:</strong> ${attendanceText}</p>
              <p><strong>Message:</strong></p>
              <div style="padding: 16px; background: #f7f4eb; border-radius: 8px;">
                ${safeMessage.replace(/\n/g, '<br>')}
              </div>
              <p style="margin-top: 24px; color: #777;">
                Antor & Nuri Wedding Invitation
              </p>
            </div>
          `,
        }),
        cache: 'no-store',
      }
    )

    if (!emailResponse.ok) {
      console.error('Resend email failed:', await emailResponse.text())

      return NextResponse.json(
        { success: true, emailSent: false },
        { status: 201 }
      )
    }

    return NextResponse.json(
      { success: true, emailSent: true },
      { status: 201 }
    )

  } catch (error) {
    console.error('RSVP submission error:', error)

    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}


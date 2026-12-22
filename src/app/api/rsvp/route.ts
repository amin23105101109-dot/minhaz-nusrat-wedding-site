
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

    // Validate guest name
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

    // Validate attendance
    if (typeof attending !== 'boolean') {
      return NextResponse.json(
        { error: 'Please select your attendance.' },
        { status: 400 }
      )
    }

    // Validate message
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

    // Supabase configuration
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: 'RSVP database is not configured.' },
        { status: 503 }
      )
    }

    // Save RSVP to Supabase.
    // guests: 1 is retained only for old database compatibility.
    // It is NOT collected from the guest.
    const dbResponse = await fetch(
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
          name: cleanName,
          guests: 1,
          attending,
          message: cleanMessage || null,
        }),
        cache: 'no-store',
      }
    )

    if (!dbResponse.ok) {
      console.error(
        'Supabase error:',
        await dbResponse.text()
      )

      return NextResponse.json(
        { error: 'Unable to save your reply. Please try again.' },
        { status: 500 }
      )
    }

    // Google Apps Script email configuration
    const scriptUrl = process.env.RSVP_SCRIPT_URL
    const webhookSecret = process.env.RSVP_WEBHOOK_SECRET

    if (!scriptUrl || !webhookSecret) {
      console.error('RSVP email configuration is missing.')

      return NextResponse.json(
        {
          success: true,
          emailSent: false,
          message: 'Your reply was saved, but email notification is not configured.',
        },
        { status: 201 }
      )
    }

    // Send notification through Google Apps Script
    const emailResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: webhookSecret,
        name: cleanName,
        attending,
        message: cleanMessage,
      }),
      redirect: 'follow',
      cache: 'no-store',
    })

    if (!emailResponse.ok) {
      console.error(
        'Google Apps Script HTTP error:',
        emailResponse.status
      )

      return NextResponse.json(
        {
          success: true,
          emailSent: false,
          message: 'Your reply was saved, but email notification failed.',
        },
        { status: 201 }
      )
    }

    const emailResult = await emailResponse.json()

    if (!emailResult.success) {
      console.error(
        'Google Apps Script email error:',
        emailResult.error
      )

      return NextResponse.json(
        {
          success: true,
          emailSent: false,
          message: 'Your reply was saved, but email notification failed.',
        },
        { status: 201 }
      )
    }

    return NextResponse.json(
      {
        success: true,
        emailSent: true,
      },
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

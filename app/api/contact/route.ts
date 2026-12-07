import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { name, email, company, message, type, budget } = data

    console.log('[Contact Submission Received]:', {
      name,
      email,
      company,
      type,
      budget,
      message,
      timestamp: new Date().toISOString(),
    })

    // When RESEND_API_KEY is configured in production environment:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send(...)

    return NextResponse.json(
      {
        success: true,
        message: 'Your inquiry has been received. Arunkumar will respond within 24 hours.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact API Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process inquiry' },
      { status: 500 }
    )
  }
}

import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { name, email, resourceId } = data

    console.log('[Lead Magnet Subscription Received]:', {
      name,
      email,
      resourceId,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      {
        success: true,
        message: 'Resource download link sent successfully.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Subscribe API Error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process subscription' },
      { status: 500 }
    )
  }
}

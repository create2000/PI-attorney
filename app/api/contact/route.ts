import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { resend } from '@/lib/resend'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, phone, email, message } = body

    // 1. Validation
    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: 'Name, phone, and email are required.' },
        { status: 400 }
      )
    }

    // 2. Save to Supabase
    const { error: supabaseError } = await supabase
      .from('leads')
      .insert([{ name, phone, email, message }])

    if (supabaseError) {
      console.error('Supabase Error:', supabaseError)
    }

    // 3. Send Email via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          from: 'Lead Management <onboarding@resend.dev>',
          to: process.env.ATTORNEY_EMAIL || 'leads@hargrovelaw.com',
          subject: `URGENT: New Case Inquiry - ${name}`,
          html: `
            <div style="font-family: serif; padding: 20px; background: #f5f0eb; color: #0a0a0a;">
              <h1 style="color: #c8860a;">New Lead Received</h1>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <blockquote style="background: #ffffff; padding: 15px; border-left: 4px solid #c8860a;">
                ${message || 'No message provided.'}
              </blockquote>
              <p style="font-size: 12px; margin-top: 20px;">Received via Hargrove & Associates Website</p>
            </div>
          `,
        })
      } catch (resendError) {
        console.error('Resend Email Error:', resendError)
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: "Success. Our team will contact you within 1 hour." 
    })
  } catch (error) {
    console.error('Contact API Error:', error)
    return NextResponse.json(
      { error: 'An internal error occurred. Please call us directly.' },
      { status: 500 }
    )
  }
}

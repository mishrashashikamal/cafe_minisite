import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
})

export async function POST(request) {
    try {
        const body = await request.json()

        const validatedData = contactSchema.parse(body)

        const { name, email, phone, message } = validatedData

        const emailContent = `
New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Message: ${message}

Submitted at: ${new Date().toISOString()}
    `.trim()

        const emailData = {
            to: process.env.CONTACT_EMAIL || 'hello@tablemitra.com',
            subject: `New Contact Form Submission from ${name}`,
            text: emailContent,
            html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
      `
        }

        if (process.env.NODE_ENV === 'production') {
            const emailResponse = await fetch(process.env.EMAIL_SERVICE_URL || 'https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${process.env.EMAIL_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(emailData),
            })

            if (!emailResponse.ok) {
                throw new Error('Failed to send email')
            }
        } else {
            console.log('Email would be sent in production:', emailData)
        }

        return NextResponse.json({
            success: true,
            message: 'Message sent successfully'
        })

    } catch (error) {
        console.error('Contact form error:', error)

        if (error instanceof z.ZodError) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Validation failed',
                    errors: error.errors
                },
                { status: 400 }
            )
        }

        return NextResponse.json(
            {
                success: false,
                message: 'Internal server error'
            },
            { status: 500 }
        )
    }
}

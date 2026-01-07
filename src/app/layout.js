import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import { constructMetadata, generateOrganizationSchema, generateProductSchema } from '../lib/seo'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-plus-jakarta',
    display: 'swap',
    weight: ['700', '800'],
})

export const metadata = constructMetadata({
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon-16x16.png',
        apple: '/apple-touch-icon.png',
    },
    other: {
        'theme-color': '#8B5E34',
    },
})

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            ...generateOrganizationSchema(),
                            ...generateProductSchema(),
                        }),
                    }}
                />
            </head>
            <body className={`${inter.className} antialiased`}>
                {children}
                <Analytics />
            </body>
        </html>
    )
}

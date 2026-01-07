export const siteConfig = {
    name: 'TableMitra',
    description: 'Turn slow weekdays into loyal customers with QR-driven offers that bring guests back on Tue–Thu.',
    url: process.env.SITE_URL || 'https://tablemitra.com',
    ogImage: '/og-image.jpg',
    links: {
        twitter: 'https://twitter.com/tablemitra',
        github: 'https://github.com/tablemitra',
    },
}

export function constructMetadata({
    title,
    description,
    image,
    icons,
    noIndex,
} = {}) {
    return {
        title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
        description: description || siteConfig.description,
        openGraph: {
            title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
            description: description || siteConfig.description,
            url: siteConfig.url,
            siteName: siteConfig.name,
            images: [
                {
                    url: image || siteConfig.ogImage,
                    width: 1200,
                    height: 630,
                    alt: siteConfig.name,
                },
            ],
            locale: 'en_US',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: title ? `${title} | ${siteConfig.name}` : siteConfig.name,
            description: description || siteConfig.description,
            images: [image || siteConfig.ogImage],
            creator: '@tablemitra',
        },
        icons,
        metadataBase: new URL(siteConfig.url),
        ...(noIndex && {
            robots: {
                index: false,
                follow: false,
            },
        }),
    }
}

export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'TableMitra',
        description: 'QR-driven sales solutions for cafes and restaurants',
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        sameAs: [
            siteConfig.links.twitter,
            siteConfig.links.github,
        ],
    }
}

export function generateProductSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'TableMitra',
        description: 'QR-driven offers, verified by OTP, and segmented WhatsApp follow-ups for cafes and restaurants',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description: 'Book a demo to learn more',
        },
    }
}

export function generateFAQSchema(faqs) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }
}

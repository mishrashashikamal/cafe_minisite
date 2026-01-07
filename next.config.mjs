/** @type {import('next').NextConfig} */
const nextConfig = {
    images: { 
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
            },
            {
                protocol: 'https',
                hostname: 'gro8-s3.s3.ap-south-1.amazonaws.com',
            },
        ],
        domains: ['res.cloudinary.com', 'gro8-s3.s3.ap-south-1.amazonaws.com'],
        formats: ['image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    },
    experimental: {
        optimizePackageImports: ['lucide-react', 'framer-motion'],
    },
    env: {
        SITE_URL: process.env.SITE_URL || 'https://tablemitra.com',
    },
}

export default nextConfig

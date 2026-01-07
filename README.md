# TableMitra

A high-converting, SEO-optimized landing page for a QR-driven sales solution that helps cafes and restaurants boost weekday sales. A product by Cissaro.

## 🚀 Features

- **SEO-First Design**: Built with Next.js 15 metadata, OpenGraph, Twitter cards, and JSON-LD
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Animations**: Subtle Framer Motion animations with reduced-motion support
- **Contact Form**: Functional contact form with Zod validation and email integration
- **Accordion Sections**: Interactive features, pricing, and FAQ sections
- **Performance Optimized**: Next.js Image optimization and Vercel Analytics

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: JavaScript (ESM)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: Next.js Route Handlers + Zod validation
- **Analytics**: Vercel Analytics

## 📁 Project Structure

```
mini-site/
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── page.js          # Landing page
│   │   │   ├── contact/
│   │   │   │   └── page.js      # Contact page
│   │   │   ├── privacy/
│   │   │   │   └── page.js      # Privacy policy
│   │   │   └── terms/
│   │   │       └── page.js      # Terms of service
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.js     # Contact form API
│   │   ├── globals.css          # Global styles
│   │   ├── layout.js            # Root layout
│   │   └── not-found.js         # 404 page
│   ├── components/
│   │   ├── navbar.js            # Navigation component
│   │   ├── hero.js              # Hero section
│   │   ├── logos-section.js     # Social proof section
│   │   ├── how-it-works.js      # Process explanation
│   │   ├── features-section.js  # Features accordion
│   │   ├── pricing-section.js   # Pricing tiers
│   │   ├── case-study.js        # Customer success story
│   │   ├── faq-section.js       # FAQ accordion
│   │   ├── cta-band.js          # Call-to-action section
│   │   ├── footer.js            # Footer component
│   │   └── contact-form.js      # Contact form
│   └── lib/
│       ├── utils.js             # Utility functions
│       └── seo.js               # SEO helpers
├── public/
│   ├── favicon.svg              # Site favicon
│   ├── robots.txt               # SEO robots file
│   └── sitemap.xml             # SEO sitemap
├── tailwind.config.js           # Tailwind configuration
├── next.config.mjs              # Next.js configuration
└── package.json                 # Dependencies
```

## 🎨 Design System

### Color Palette

- **Brand Colors**: Warm cafe theme with espresso browns and latte creams
- **Accent Colors**: Fresh herb green for CTAs and highlights
- **Neutral Colors**: Professional grays for text and backgrounds

### Typography

- **Headings**: Plus Jakarta Sans (800/700)
- **Body**: Inter (400/500)

### Components

- **Cards**: Rounded-2xl with soft shadows
- **Buttons**: Brand-500 on brand-900 backgrounds
- **Spacing**: Consistent section padding and margins

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd mini-site
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Environment Variables

Create a `.env.local` file with the following variables:

```env
# Site Configuration
SITE_URL=https://tablemitra.com

# Email Service (for contact form)
EMAIL_SERVICE_URL=https://api.resend.com/emails
EMAIL_API_KEY=your_email_api_key
CONTACT_EMAIL=hello@tablemitra.com
```

## 📱 Landing Page Sections

1. **Hero**: Main headline and CTA
2. **Logos**: Social proof and statistics
3. **How It Works**: 4-step process explanation
4. **Features**: Expandable feature details
5. **Pricing**: Three-tier pricing with expandable details
6. **Case Study**: Customer success story
7. **FAQ**: Common questions and answers
8. **CTA Band**: Final call-to-action
9. **Footer**: Links and contact information

## 🔧 Customization

### Colors

Update the brand colors in `tailwind.config.js`:

```javascript
colors: {
  brand: {
    50: '#FFF6E9',   // Cream
    500: '#8B5E34',  // Caramel
    900: '#2C1810',  // Espresso
  },
  accent: {
    500: '#2E7D32',  // Fresh herb green
  }
}
```

### Content

- Update text content in component files
- Modify images and icons in the `public/` directory
- Adjust contact form fields in `components/contact-form.js`

### SEO

- Update site configuration in `src/lib/seo.js`
- Modify metadata in `src/app/layout.js`
- Update `robots.txt` and `sitemap.xml`

## 📊 Performance

- **Lighthouse Score**: Target ≥95 across all metrics
- **Image Optimization**: Next.js Image with WebP support
- **Font Loading**: Optimized with `next/font`
- **Bundle Analysis**: Built-in Next.js bundle analyzer

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

- **Netlify**: Compatible with Next.js static export
- **AWS Amplify**: Full Next.js support
- **Self-hosted**: Docker deployment available

## 📈 Analytics

The project includes Vercel Analytics by default. To use alternative analytics:

1. Update `src/app/layout.js`
2. Replace Vercel Analytics with your preferred solution
3. Update environment variables accordingly

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Email: hello@tablemitra.com
- Documentation: [Add your docs URL]
- Issues: [GitHub Issues URL]

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for smooth animations
- Lucide for beautiful icons

import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'OG Capital Mobile Window Tinting & Removal | DMV\'s Trusted Master Since 2006',
  description: '18 years of excellence. The DMV\'s original mobile window tinting expert. Trusted by athletes, celebrities, and Secret Service. 24/7 availability. Premium ceramic & carbon tint. Serving DC, Maryland & Virginia.',
  keywords: 'window tinting DMV, mobile window tint DC, ceramic tint Maryland, car window tinting Virginia, OG Capital tint, 24/7 window tinting',
  openGraph: {
    title: 'OG Capital Mobile Window Tinting & Removal',
    description: 'DMV\'s Trusted Master of Tinting — 18 Years of Integrity & Craftsmanship',
    url: 'https://ogcapitaltint.com',
    siteName: 'OG Capital Mobile Window Tinting',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OG Capital Mobile Window Tinting & Removal',
    description: 'DMV\'s Trusted Master of Tinting — 18 Years of Integrity & Craftsmanship',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "OG Capital Mobile Window Tinting & Removal",
              "image": "/images/logo.png",
              "telephone": "(202) 977-7483",
              "email": "info@ogcapitaltint.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Washington",
                "addressRegion": "DC",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 38.9072,
                "longitude": -77.0369
              },
              "url": "https://ogcapitaltint.com",
              "openingHours": "Mo-Su 00:00-23:59",
              "priceRange": "$$",
              "areaServed": [
                "Washington, DC",
                "Maryland",
                "Virginia"
              ],
              "serviceType": [
                "Automotive Window Tinting",
                "Ceramic Window Tinting",
                "Residential Window Tinting",
                "Commercial Window Tinting",
                "Window Tint Removal"
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "500"
              },
              "founder": {
                "@type": "Person",
                "name": "Richard",
                "jobTitle": "Master Tint Installer"
              },
              "foundingDate": "2006",
              "description": "The DMV's original mobile window tinting expert. 18 years of excellence, trusted by athletes, celebrities, and Secret Service. Premium ceramic and carbon tint installations with 24/7 availability."
            })
          }}
        />
      </head>
      <body className="min-h-screen bg-brand-dark text-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

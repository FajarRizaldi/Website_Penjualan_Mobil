import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: {
    default: 'Dealership Mobil - Temukan Mobil Impian Anda',
    template: '%s | Dealership Mobil'
  },
  description: 'Website penjualan mobil modern dan interaktif dengan koleksi terbaik. Layanan lengkap untuk pembelian, penjualan, service, dan test drive mobil.',
  keywords: 'mobil, dealership, jual mobil, beli mobil, toyota, honda, bmw, mercedes, audi, service mobil, test drive, showroom mobil',
  authors: [{ name: 'Dealership Mobil Team' }],
  creator: 'Dealership Mobil',
  publisher: 'Dealership Mobil',
  robots: 'index, follow',
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://dealer-mobil.vercel.app',
    siteName: 'Dealership Mobil',
    title: 'Dealership Mobil - Temukan Mobil Impian Anda',
    description: 'Website penjualan mobil modern dan interaktif dengan koleksi terbaik',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dealership Mobil - Showroom Mobil Terpercaya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dealership Mobil - Temukan Mobil Impian Anda',
    description: 'Website penjualan mobil modern dan interaktif dengan koleksi terbaik',
    images: ['/og-image.jpg'],
    creator: '@dealer_mobil',
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#3b82f6',
      },
    ],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="your-verification-code" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={`font-sans antialiased bg-white dark:bg-gray-900 transition-colors duration-300`}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
        
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CarDealer",
              "name": "Dealership Mobil",
              "description": "Dealer mobil terpercaya dengan koleksi mobil baru dan bekas terbaik di Indonesia",
              "url": "https://dealer-mobil.vercel.app",
              "telephone": "+62-21-1234-5678",
              "email": "hello@dealer-mobil.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Mobil No. 123",
                "addressLocality": "Jakarta",
                "addressRegion": "DKI Jakarta",
                "postalCode": "12345",
                "addressCountry": "ID"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-6.2088",
                "longitude": "106.8456"
              },
              "openingHours": [
                "Mo-Fr 08:00-18:00",
                "Sa 08:00-16:00",
                "Su 09:00-15:00"
              ],
              "priceRange": "Rp 100.000.000 - Rp 5.000.000.000",
              "paymentAccepted": ["Cash", "Credit Card", "Transfer Bank", "Kredit"],
              "currenciesAccepted": "IDR",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Mobil Tersedia",
                "itemListElement": [
                  {
                    "@type": "OfferCatalog",
                    "name": "Mobil Baru",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Car",
                          "name": "Toyota RAV4 Hybrid",
                          "brand": "Toyota",
                          "bodyType": "SUV"
                        }
                      }
                    ]
                  }
                ]
              },
              "areaServed": {
                "@type": "Country",
                "name": "Indonesia"
              }
            })
          }}
        />
      </body>
    </html>
  )
}
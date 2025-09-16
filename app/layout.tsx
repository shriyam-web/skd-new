import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import { Providers } from './providers';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/sonner';

const playfairDisplay = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
});

const poppins = Poppins({ 
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'SKD Propworld Private Limited | Premium Real Estate in YEIDA & Greater Noida',
  description: 'Buy premium YEIDA residential plots with SKD Propworld. Near Noida Airport, Film City, ICC stadium & F1 track. Global presence across India, Dubai, Singapore, USA, UK, Canada.',
  keywords: 'YEIDA residential plots, YEIDA plots for sale, Yamuna Expressway residential plots, plots near Noida airport, Greater Noida plots, SKD Propworld',
  authors: [{ name: 'SKD Propworld Private Limited' }],
  creator: 'SKD Propworld Private Limited',
  publisher: 'SKD Propworld Private Limited',
  metadataBase: new URL('https://skdpropworld.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'SKD Propworld Private Limited | Premium Real Estate',
    description: 'Buy premium YEIDA residential plots with SKD Propworld. Near Noida Airport, Film City, ICC stadium & F1 track.',
    siteName: 'SKD Propworld',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SKD Propworld - Premium Real Estate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SKD Propworld Private Limited | Premium Real Estate',
    description: 'Buy premium YEIDA residential plots with SKD Propworld. Near Noida Airport, Film City, ICC stadium & F1 track.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "SKD Propworld Private Limited",
              "url": "https://skdpropworld.com",
              "logo": "https://skdpropworld.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-9091010909",
                "contactType": "customer service",
                "email": "official.skdproperties@gmail.com"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "7th and 8th Floor, Kaison Square Tower, Alpha 1 Commercial Belt",
                "addressLocality": "Greater Noida",
                "addressRegion": "Uttar Pradesh",
                "addressCountry": "IN"
              },
              "sameAs": [
                "https://www.facebook.com/skdpropworld",
                "https://www.instagram.com/skdpropworld",
                "https://www.linkedin.com/company/skdpropworld"
              ]
            })
          }}
        />
      </head>
      <body className={`${playfairDisplay.variable} ${poppins.variable} antialiased`}>
        <Providers>
          <div className="min-h-screen bg-background">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
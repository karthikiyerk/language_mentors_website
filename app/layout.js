import './globals.css'
import { Providers } from './providers'
import { getMetadata } from '@/src/lib/content'
import { SpeedInsights } from '@vercel/speed-insights/next'

const metadata = getMetadata()

export { metadata }

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords} />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:image" content={metadata.ogImage} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content={metadata.ogImage} />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        <title>{metadata.title}</title>
        
        {/* Structured Data - Educational Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: 'The Language Mentors',
              description: metadata.description,
              url: 'https://thelanguagementors.com',
              logo: metadata.ogImage,
              telephone: '+91 98765 43210',
              email: 'info@thelanguagementors.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '123 Education Hub, MG Road',
                addressLocality: 'Bangalore',
                addressRegion: 'Karnataka',
                postalCode: '560001',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://facebook.com/thelanguagementors',
                'https://instagram.com/thelanguagementors',
                'https://linkedin.com/company/thelanguagementors',
                'https://youtube.com/@thelanguagementors',
              ],
            }),
          }}
        />
        
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
        <SpeedInsights />
      </body>
    </html>
  )
}

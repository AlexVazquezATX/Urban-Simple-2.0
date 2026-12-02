import Script from 'next/script'
import { preconnect } from 'react-dom'
import type { Metadata } from 'next'

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID

// Standard Meta Pixel base code, wrapped so it can only ever run once per page.
const META_PIXEL_BOOTSTRAP = META_PIXEL_ID
  ? `if(!window.fbq){!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');}`
  : null

export const metadata: Metadata = {
  title: 'Commercial Cleaning for Austin Restaurants and Hotels | Urban Simple',
  description:
    "Urban Simple handles overnight and turn-day cleaning for Austin's food and beverage and hospitality venues. Inc. 5000 three times. Book a free walkthrough.",
  alternates: {
    canonical: 'https://urbansimple.net/walkthrough',
  },
  openGraph: {
    type: 'website',
    url: 'https://urbansimple.net/walkthrough',
    title: 'Commercial Cleaning for Austin Restaurants and Hotels | Urban Simple',
    description:
      "Urban Simple handles overnight and turn-day cleaning for Austin's food and beverage and hospitality venues. Inc. 5000 three times. Book a free walkthrough.",
    siteName: 'Urban Simple',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Cleaning for Austin Restaurants and Hotels | Urban Simple',
    description:
      "Urban Simple handles overnight and turn-day cleaning for Austin's food and beverage and hospitality venues. Inc. 5000 three times. Book a free walkthrough.",
  },
  robots: { index: true, follow: true },
}

export default function WalkthroughLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // The PageView beacon goes to www.facebook.com; open that connection early.
  if (META_PIXEL_ID) preconnect('https://www.facebook.com')

  return (
    <>
      {META_PIXEL_BOOTSTRAP && (
        <>
          {/* Ad visitors land here cold, and Meta only counts a landing page
              view once the pixel has loaded and fired. A plain inline script
              runs as soon as the HTML arrives, so the pixel no longer waits
              for the page's own JavaScript to download and hydrate first. */}
          <script dangerouslySetInnerHTML={{ __html: META_PIXEL_BOOTSTRAP }} />
          {/* Inline scripts do not run on in-app navigation (for example
              home page to /walkthrough), so keep the post-hydration loader
              as a fallback. The window.fbq guard makes it a no-op when the
              inline script above already ran. */}
          <Script
            id="meta-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: META_PIXEL_BOOTSTRAP }}
          />
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              alt=""
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            />
          </noscript>
        </>
      )}

      {GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga4-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA4_ID}');
              `,
            }}
          />
        </>
      )}

      {children}
    </>
  )
}

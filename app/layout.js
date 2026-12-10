import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { SITE_URL } from "@/lib/wordpress";

const inter = localFont({
  src: "../public/fonts/Inter-Variable.woff2",
  variable: "--font-sans",
});
const boldonse = localFont({
  src: "../public/fonts/Boldonse-Regular.ttf",
  variable: "--font-boldonse",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Full-Service Digital Marketing and Web Development Agency USA| Webnex Designs",
  description:
    "Webnex Designs is a digital marketing/ web development firm in the USA that provides affordable SEO, web design, app development, branding, and eCommerce. Expand your business through innovative ideas that will produce quantifiable outcomes.",
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "SFGOC3aTD5Da9bb-rnd-ataJG8NI_zEkTwyGpT9NHkY",
  },
  openGraph: {
    type: "website",
    title: "Digital Brand Development Agency | Webnex Designs",
    url: "https://webnexdesigns.com/",
    images: [
      {
        url: "https://webnexdesigns.com/Website/WebnexDesignsAppDevelopment/mobile-app.png",
      },
    ],
    description:
      "Webnex Designs offers creative branding, web development, app development, SEO, and digital marketing services to help your business grow and stand out online.",
  },
};

import { ClientLayout } from "@/components/shared/client-layout";
import { ContentProvider } from "@/components/content/content-provider";
import { getSiteContentMap } from "@/lib/content";

// Tracking IDs are set on WordPress' "Site-wide content" page (Tracking tab).
// "none" removes Tag Manager; anything that isn't an ID is ignored.
function trackingId(value, pattern, fallback = "") {
  const id = typeof value === "string" ? value.trim() : "";
  if (/^none$/i.test(id)) return "";
  return pattern.test(id) ? id : fallback;
}

export default async function RootLayout({ children }) {
  const siteContent = await getSiteContentMap();
  const gtmId = trackingId(siteContent?.["site/tracking:gtm"], /^GTM-[A-Z0-9]+$/, "GTM-5WWV7K22");
  const gaId = trackingId(siteContent?.["site/tracking:ga4"], /^G-[A-Z0-9]+$/);

  return (
    <html lang="en" suppressHydrationWarning>
      {gtmId ? <GoogleTagManager gtmId={gtmId} /> : null}
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
{/*
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Website",
                  url: "https://webnexdesigns.com/",
                  name: "Webnex Designs",
                  description:
                    "Webnex Designs offers creative branding, web development, app development, SEO, and digital marketing services to help your business grow and stand out online.",
                  keywords: "Digital Brand Development Agency USA",
                  inLanguage: "en-US",
                },
              ],
            }),
          }}
        />
*/}
<meta name="google-site-verification" content="jDWG9wltWycNyKOT5EQjxxMyGpB0ovY1gq2WsrFs0Jg" />

<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-8CE18KEH3R"
  strategy="afterInteractive"
/>
  <Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-8CE18KEH3R');
  `}
</Script>
  
      </head>
      <body
        className={`${boldonse.variable} ${inter.variable} font-sans antialiased overflow-x-hidden`}
      >
        {/* <Script
          src="https://www.google.com/recaptcha/api.js"
          strategy="lazyOnload"
        /> */}
        {/* Google Tag Manager (noscript) */}
        {/* <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5WWV7K22"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript> */}
        {/* End Google Tag Manager (noscript) */}
        <ContentProvider content={siteContent}>
          <ClientLayout>{children}</ClientLayout>
        </ContentProvider>
        {/* <Script
          id="tawk-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/688cfa1b8ba539192ec9a4de/1j1jb1v3o';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        /> */}
      </body>
    </html>
  );
}

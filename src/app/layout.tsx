import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteLoader } from "@/components/SiteLoader";
import { CustomCursor } from "@/components/CustomCursor";
import { SiteProtection } from "@/components/SiteProtection";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeCustomizerWidget } from "@/components/ThemeCustomizerWidget";
import {
  SITE_NAME,
  SITE_URL,
  buildGlobalGraphJsonLd,
  createPageMetadata,
} from "@/lib/seo";
import "./globals.css";

const rootSeo = createPageMetadata({
  title:
    "Website Development Company in India | Custom Web, Shopify, CRM, ERP & SEO | Techno Dorbit",
  description:
    "Techno Dorbit is an IT and website development company in India helping startups and enterprises with custom web development, WordPress, Shopify stores, CRM & ERP software, mobile apps, SEO services, graphic design, digital marketing & animated videos across India.",
  path: "/",
});

export const metadata: Metadata = {
  ...rootSeo,
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "IT Services & Website Development",
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={GeistSans.variable}
      data-theme="dark"
      data-accent="orbit"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var a=localStorage.getItem('td-accent'),m=localStorage.getItem('td-theme'),r=document.documentElement;if(/^(orbit|jade|ember|rose|sky|graphite)$/.test(a||''))r.dataset.accent=a;if(m==='light'||m==='dark'){r.dataset.theme=m;r.style.colorScheme=m;}}catch(e){}})();`,
          }}
        />
        <JsonLd data={buildGlobalGraphJsonLd()} />
      </head>
      <body
        className="min-h-screen bg-td-bg text-td-ink antialiased"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            <SiteLoader />
            {children}
            <ThemeCustomizerWidget />
            <SiteProtection />
            <CustomCursor />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

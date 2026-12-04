import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeCustomizerWidget } from "@/components/ThemeCustomizerWidget";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Techno Dorbit | Website Development Company, Custom Software, CRM, ERP & Digital Marketing",
  description:
    "Techno Dorbit is an IT and digital solutions company serving Indian and international businesses. Custom website development, WordPress & Shopify stores, CRM & ERP solutions, mobile application development, SEO services, graphic design, digital marketing and animated videos.",
  keywords: [
    "Website Development Company",
    "Custom Website Development",
    "WordPress Development Services",
    "Shopify Development Services",
    "CRM Development",
    "ERP Solutions",
    "SEO Services",
    "Graphic Design Services",
    "Digital Marketing Agency",
    "Application Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={GeistSans.variable}
      data-theme="dark"
      data-accent="orbit"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var a=localStorage.getItem('td-accent'),m=localStorage.getItem('td-theme'),r=document.documentElement;if(a)r.dataset.accent=a;if(m==='light'||m==='dark'){r.dataset.theme=m;r.style.colorScheme=m;}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className="min-h-screen bg-td-bg text-td-ink antialiased"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            {children}
            <ThemeCustomizerWidget />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

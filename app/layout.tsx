import type { Metadata, Viewport } from "next";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://codevertex.site"),

title: {
  default: "CodeVertex | Software Development Company",
  template: "%s | CodeVertex",
},

 description:
  "CodeVertex is a premium Software Development Company providing Custom Software Development, ERP, CRM, SaaS, AI Automation, Web Development, Mobile Apps, Desktop Applications and Enterprise Solutions worldwide.",

  verification: {
  google: "a8fWKXY4jYEKOekcTqwzN_5bxysVDQfqRdDtOXuOOeY",
},

keywords: [
  "Software Development Company",
  "Custom Software Development",
  "ERP Development",
  "CRM Development",
  "SaaS Development",
  "AI Automation",
  "Web Development",
  "Mobile App Development",
  "Desktop Application Development",
  "Enterprise Software",
  "Business Automation",
  "Cloudflare Development",
  "Next.js Development",
  "React Development",
],
 authors: [
  {
    name: "CodeVertex",
    url: "https://codevertex.site",
  },
],
creator: "CodeVertex",
publisher: "CodeVertex",
applicationName: "CodeVertex",
category: "Technology",

  robots: {
  index: true,
  follow: true,
  nocache: false,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
},
 openGraph: {
  title: "CodeVertex | Software Development Company",
  description:
    "Premium Software Development Company specializing in ERP, CRM, SaaS, AI Automation, Web, Mobile and Desktop Application Development.",
  url: "https://codevertex.site",
  siteName: "CodeVertex",
  locale: "en_US",
  type: "website",

  images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "CodeVertex",
    },
  ],
},

 twitter: {
  card: "summary_large_image",
  title: "CodeVertex",
  description:
    "Premium Software Development Company specializing in ERP, CRM, SaaS and AI Automation.",
  creator: "@CodeVertex",
  images: ["/og-image.jpg"],
},

icons: {
  icon: "/favicon.ico",
  shortcut: "/favicon.ico",
  apple: "/apple-touch-icon.png",
},
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
  <html lang="en" className="scroll-smooth" suppressHydrationWarning>
     <body className="min-h-screen bg-slate-950 text-white antialiased selection:bg-cyan-500 selection:text-white">
        <Header />

        <main className="min-h-screen">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
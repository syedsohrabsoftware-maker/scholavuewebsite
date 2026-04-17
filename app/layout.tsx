import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppBadge from "../components/WhatsAppBadge";
import { organizationSchema } from "@/lib/metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 📱 Viewport configuration (Must be separate from Metadata in Next.js 14+)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 🎯 Global Metadata for Root (Home Page)
export const metadata: Metadata = {
  metadataBase: new URL("https://www.schoolmanagementsoftwares.com"),
  title: "ScholaVue | School Management Software India | Best ERP for Schools",
  description:
    "ScholaVue is the #1 school management software in India. Cloud-based school ERP with attendance, fees, exams, results, and digital school portal for Indian schools.",
  keywords: [
    "school management software India",
    "school ERP software",
    "school management system",
    "digital school management",
    "school administration software India",
    "CBSE school management",
    "online school portal",
  ],
  authors: [{ name: "ScholaVue" }],
  applicationName: "ScholaVue",
  verification: {
    google: "YOUR-GOOGLE-VERIFICATION-CODE", // Replaces <meta name="google-site-verification" ... />
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "ScholaVue | Best School Management Software for Indian Schools",
    description:
      "Complete school management solution. Attendance, fees, exams, results, and more. Used by 500+ schools in India.",
    url: "https://www.schoolmanagementsoftwares.com",
    siteName: "ScholaVue",
    images: [
      {
        url: "/og-image.png", // Usually best to use relative path if it's hosted on the same domain
        width: 1200,
        height: 630,
        alt: "ScholaVue School Management",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScholaVue | School Management Software India",
    description: "All-in-one school management ERP for Indian schools",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  other: {
    // Custom meta tags like WhatsApp Integration go here
    "og:phone_number": "+91-73034-29397",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <Navbar />

        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
        <WhatsAppBadge />
      </body>
    </html>
  );
}
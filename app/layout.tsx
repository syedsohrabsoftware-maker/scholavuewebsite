import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Path dhyan rakhna: app folder ke bahar nikal kar components me ja rahe hain
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppBadge from "../components/WhatsAppBadge";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ScholaVue ka SEO Metadata
export const metadata: Metadata = {
  title: "ScholaVue | Premium School Management SaaS",
  description: "Upgrade your school's administration with ScholaVue. The all-in-one, cloud-based ERP for attendance, fees, exams, and seamless school management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // scroll-smooth add kiya hai taaki menu links par click karne se smooth scrolling ho
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        
        {/* flex-grow lagaya hai taaki agar content kam bhi ho, toh Footer humesha bottom me rahe */}
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer />
        <WhatsAppBadge />
      </body>
    </html>
  );
}
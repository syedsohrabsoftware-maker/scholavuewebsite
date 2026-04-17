import type { Metadata } from "next";

const baseUrl = "https://www.schoolmanagementsoftwares.com";

export const createMetadata = (
  title: string,
  description: string,
  keywords: string[],
  path: string = ""
): Metadata => {
  const url = `${baseUrl}${path}`;

  return {
    title: `${title} | ScholaVue - School Management Software`,
    description,
    keywords: [...keywords, "school management", "school software", "India"],
    openGraph: {
      title: `${title} | ScholaVue`,
      description,
      url,
      siteName: "ScholaVue",
      type: "website",
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "ScholaVue - School Management Software",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ScholaVue`,
      description,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
    // Canonical belongs strictly inside "alternates" in Next.js
    alternates: {
      canonical: url,
    },
  };
};

// Structured Data (JSON-LD)
export const createSchemaMarkup = (
  type: "Organization" | "Product" | "BreadcrumbList" | "FAQPage",
  data: Record<string, any>
) => {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type,
  };

  return {
    __html: JSON.stringify({ ...baseSchema, ...data }),
  };
};

// Common Schema for Organization
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ScholaVue",
  url: "https://www.schoolmanagementsoftwares.com",
  logo: "https://www.schoolmanagementsoftwares.com/logo.png",
  description: "Premium School Management SaaS for Indian Schools",
  foundingDate: "2024",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    telephone: "+91-73034-29397",
  },
  sameAs: [
    "https://www.facebook.com/scholavue",
    "https://twitter.com/scholavue",
    "https://www.linkedin.com/company/scholavue",
  ],
};

// Product Schema
export const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "ScholaVue - School Management Software",
  description: "All-in-one cloud-based school management platform for Indian schools",
  url: "https://www.schoolmanagementsoftwares.com",
  image: "https://www.schoolmanagementsoftwares.com/product-image.png",
  brand: {
    "@type": "Brand",
    name: "ScholaVue",
  },
  offers: {
    // Changed to AggregateOffer to support a "starting at" concept correctly
    "@type": "AggregateOffer", 
    url: "https://www.schoolmanagementsoftwares.com/pricing",
    priceCurrency: "INR",
    lowPrice: "0", // Replace with your actual starting numerical price (Google requires a number)
    offerCount: "1" 
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "250",
  },
};
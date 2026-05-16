import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://gaganrajput.dev"; // Replace with your actual domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gagan Rajput — Full Stack Developer | NIT Jalandhar",
    template: "%s | Gagan Rajput",
  },
  description:
    "Gagan Rajput is a Full Stack Developer, AI/ML Enthusiast, and Open Source Contributor studying Computer Science at NIT Jalandhar. Building production-grade apps with Go, Kotlin, React, TypeScript, and Next.js.",
  keywords: [
    "Gagan Rajput",
    "Gagan Rajput portfolio",
    "Gagan Rajput developer",
    "Gagan Rajput NIT Jalandhar",
    "Gagan Rajput CSE",
    "Gagan Rajput full stack developer",
    "Gagan Rajput software engineer",
    "gagansokhal-coder",
    "gagan rajput github",
    "gagan rajput linkedin",
    "NIT Jalandhar developer",
    "NIT Jalandhar CSE student",
    "full stack developer India",
    "AI ML enthusiast NIT",
    "open source contributor India",
    "React developer portfolio",
    "Go developer portfolio",
    "Kotlin developer India",
    "Lok Diksha app",
    "Bero marketplace",
    "CMK Feeds website",
  ],
  authors: [{ name: "Gagan Rajput", url: siteUrl }],
  creator: "Gagan Rajput",
  publisher: "Gagan Rajput",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },

  /* ── Open Graph (Facebook, LinkedIn, WhatsApp) ── */
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Gagan Rajput — Developer Portfolio",
    title: "Gagan Rajput — Full Stack Developer | NIT Jalandhar",
    description:
      "Full Stack Developer & AI/ML Enthusiast at NIT Jalandhar. Building production-grade apps with Go, Kotlin, React & Next.js. Open source contributor.",
    images: [
      {
        url: `${siteUrl}/gagan-headshot.png`,
        width: 1200,
        height: 1200,
        alt: "Gagan Rajput — Full Stack Developer",
        type: "image/png",
      },
    ],
  },

  /* ── Twitter Cards ── */
  twitter: {
    card: "summary_large_image",
    title: "Gagan Rajput — Full Stack Developer | NIT Jalandhar",
    description:
      "Full Stack Developer & AI/ML Enthusiast at NIT Jalandhar. Building production-grade apps with Go, Kotlin, React & Next.js.",
    images: [`${siteUrl}/gagan-headshot.png`],
    creator: "@gaganrajput", // Replace with your Twitter handle if you have one
  },

  /* ── Verification ── */
  // Uncomment these after verifying with Google/Bing:
  // verification: {
  //   google: "YOUR_GOOGLE_VERIFICATION_CODE",
  //   yandex: "YOUR_YANDEX_CODE",
  //   other: { "msvalidate.01": "YOUR_BING_CODE" },
  // },

  /* ── Additional ── */
  category: "technology",
  other: {
    "theme-color": "#0a0e1a",
    "msapplication-TileColor": "#60a5fa",
  },
};

/* ── JSON-LD Structured Data ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Gagan Rajput",
  url: siteUrl,
  image: `${siteUrl}/gagan-headshot.png`,
  jobTitle: "Full Stack Developer",
  description:
    "First-year Computer Science and Engineering student at NIT Jalandhar, specializing in full-stack development, AI/ML, and open source.",
  email: "gaganrajput1008@gmail.com",
  telephone: "+91-9465774926",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Dr B R Ambedkar National Institute of Technology Jalandhar",
    alternateName: "NIT Jalandhar",
    url: "https://www.nitj.ac.in/",
  },
  knowsAbout: [
    "Full Stack Development",
    "React",
    "Next.js",
    "Go",
    "Kotlin",
    "TypeScript",
    "Python",
    "Docker",
    "REST APIs",
    "PostgreSQL",
    "AI/ML",
    "Android Development",
    "Open Source",
  ],
  sameAs: [
    "https://github.com/gagansokhal-coder",
    "https://linkedin.com/in/gagan-rajput-936409387/",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jalandhar",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
  knowsLanguage: [
    { "@type": "Language", name: "Hindi" },
    { "@type": "Language", name: "English" },
  ],
};

/* Portfolio / CreativeWork schema */
const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Gagan Rajput — Developer Portfolio",
  url: siteUrl,
  description:
    "Personal portfolio website of Gagan Rajput, a Full Stack Developer and CSE student at NIT Jalandhar.",
  author: {
    "@type": "Person",
    name: "Gagan Rajput",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
        />
        {/* Canonical */}
        <link rel="canonical" href={siteUrl} />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/gagan-headshot.png" />
        {/* Theme */}
        <meta name="theme-color" content="#0a0e1a" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

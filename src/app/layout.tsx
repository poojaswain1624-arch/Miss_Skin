import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { FloatingParticles } from "@/components/motion/FloatingParticles";
import { DepthMeter } from "@/components/motion/DepthMeter";
import { Navbar } from "@/components/layout/Navbar";
import { ConsultationPopup } from "@/components/ui/ConsultationPopup";
import { CLINIC_BRANCHES, CLINIC_CONTACT } from "@/data/clinicData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Miss Skin Clinic Bangalore | Dermatologist and Skin Care Clinic",
  description:
    "Misskin Skin Clinic is a doctor-led dermatology and aesthetic clinic in Bangalore across Jayanagar, RR Nagar, HRBR Layout, and Sadashivanagar. Book an in-person dermatologist consultation.",
  keywords: [
    "Dermatologist in Bangalore",
    "Miss Skin Clinic Bangalore",
    "Misskin",
    "Acne treatment Bangalore",
    "Laser hair removal Bangalore",
    "Hydrafacial Bangalore",
    "HIFU skin tightening Bangalore",
  ],
  openGraph: {
    title: "Miss Skin Clinic Bangalore | Dermatologist and Skin Care Clinic",
    description:
      "Doctor-led medical and aesthetic dermatology across four branches in Bangalore.",
    type: "website",
    locale: "en_IN",
    siteName: "Misskin",
  },
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Miss Skin Clinic Bangalore (Misskin)",
  url: "https://misskin.in",
  telephone: CLINIC_CONTACT.phoneDisplay,
  email: CLINIC_CONTACT.email,
  medicalSpecialty: "Dermatology",
  openingHours: "Mo-Su 10:00-20:00",
  sameAs: [CLINIC_CONTACT.instagramUrl, CLINIC_CONTACT.youtubeUrl],
  department: CLINIC_BRANCHES.map((branch) => ({
    "@type": "MedicalClinic",
    name: `Misskin Skin Clinic — ${branch.name}`,
    telephone: branch.phone,
    openingHours: "Mo-Su 10:00-20:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address,
      addressLocality: "Bengaluru",
      addressRegion: "KA",
      addressCountry: "IN",
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="font-sans bg-cream text-cocoa antialiased selection:bg-peach/30 selection:text-cocoa">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />

        <SmoothScrollProvider>
          <FloatingParticles />
          <div className="grain-overlay" aria-hidden="true" />
          <Navbar />
          <DepthMeter />
          <div id="main-content">{children}</div>
          <ConsultationPopup />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ServicesDirectory } from "@/components/sections/ServicesDirectory";
import { ClosingLensFooter } from "@/components/layout/ClosingLensFooter";

export const metadata: Metadata = {
  title: "Treatments & Services | Miss Skin Clinic Bangalore",
  description:
    "Explore dermatologist-supervised procedures at Misskin Bangalore including Hydrafacial, Botox, HIFU, Chemical Peel, Laser Hair Removal, MNRF, and IV Glutathione.",
};

export default function ServicesPage() {
  return (
    <main className="bg-cream">
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-5 py-36 text-sm text-cocoa-muted">
            Loading treatments...
          </div>
        }
      >
        <ServicesDirectory />
      </Suspense>
      <ClosingLensFooter />
    </main>
  );
}

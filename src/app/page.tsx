import { DepthJourneyHero } from "@/components/sections/DepthJourneyHero";
import { ConcernSelectorSection } from "@/components/sections/ConcernSelectorSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TreatmentsLensRail } from "@/components/sections/TreatmentsLensRail";
import { AdvancedMachinesSection } from "@/components/sections/AdvancedMachinesSection";
import { VisitStepsSection } from "@/components/sections/VisitStepsSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BlogLibrarySection } from "@/components/sections/BlogLibrarySection";
import { ClinicsSection } from "@/components/sections/ClinicsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { AppointmentSection } from "@/components/sections/AppointmentSection";
import { ClosingLensFooter } from "@/components/layout/ClosingLensFooter";

export default function HomePage() {
  return (
    <main>
      <DepthJourneyHero />
      <ConcernSelectorSection />
      <AboutSection />
      <StatsSection />
      <TreatmentsLensRail />
      <AdvancedMachinesSection />
      <VisitStepsSection />
      <ResultsSection />
      <DoctorsSection />
      <TestimonialsSection />
      <BlogLibrarySection />
      <ClinicsSection />
      <FaqSection />
      <AppointmentSection />
      <ClosingLensFooter />
    </main>
  );
}

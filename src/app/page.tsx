import React from "react";
import { getPublicProductInfo } from "@/lib/config";
import { SiteConfigProvider } from "@/components/SiteConfigContext";
import { ScrollAnimationEngine } from "@/components/ScrollAnimationEngine";
import { Navbar } from "@/components/Navbar";
import { BookFlightSections } from "@/components/BookFlightSections";
import { ChaptersAndAnatomy } from "@/components/ChaptersAndAnatomy";
import { RoadmapAndTools } from "@/components/RoadmapAndTools";
import { AudienceAndPreview } from "@/components/AudienceAndPreview";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PurchaseFaqFinalFooter } from "@/components/PurchaseFaqFinalFooter";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const product = getPublicProductInfo();

  return (
    <SiteConfigProvider product={product}>
      <ScrollAnimationEngine />
      <Navbar />
      <main>
        <BookFlightSections />
        <ChaptersAndAnatomy />
        <RoadmapAndTools />
        <AudienceAndPreview />
        <TestimonialsSection />
        <PurchaseFaqFinalFooter />
      </main>
    </SiteConfigProvider>
  );
}

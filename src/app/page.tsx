import { Suspense } from "react";
import AerialExplorer from "@/components/AerialExplorer";
import { Story, SuitesIndex, Experience, Dining, Experiences, GallerySection, Reviews, Location } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Suspense fallback={<div className="h-[100svh] bg-forest-deep" />}>
        <AerialExplorer />
      </Suspense>
      <Story />
      <SuitesIndex />
      <Experience />
      <Dining />
      <Experiences />
      <Reviews />
      <GallerySection />
      <Location />
    </>
  );
}

"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  HeroSection,
  ProjectsSection,
  BlogSection,
  ProblemsOfClientSection,
  SituationSection,
  ProceduceSection,
  PriceTableSection,
  FormContactSection,
} from "@/components/HomePage";
import BubblesOnBackground from "@/components/BublesOnBackground";

export default function Home() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="scroll-smooth">
      <div>
        <HeroSection />
      </div>
      <div>
        <SituationSection />
      </div>
      <BubblesOnBackground />
      <div>
        <ProblemsOfClientSection />
      </div>
      <div>
        <ProceduceSection />
      </div>
      <div>
        <ProjectsSection />
      </div>
      <div>
        <PriceTableSection />
      </div>
      <div>
        <BlogSection />
      </div>
      <div>
        <FormContactSection />
      </div>
    </div>
  );
}

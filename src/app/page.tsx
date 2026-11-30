import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Work } from "@/components/sections/work";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Contact } from "@/components/sections/contact";
import { MobileCvButton } from "@/components/mobile-cv-button";
import { getMonthsOfExperience } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero monthsOfExperience={getMonthsOfExperience()} />
      <Experience />
      <Work />
      <Skills />
      <Education />
      <Contact />
      <MobileCvButton />
    </>
  );
}

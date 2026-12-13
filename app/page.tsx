import { ColorCheck } from "@/components/sections/home/ColorCheck";
import { FinalCta } from "@/components/sections/home/FinalCta";
import { Hero } from "@/components/sections/home/Hero";
import { ProcessSummary } from "@/components/sections/home/ProcessSummary";
import { Services } from "@/components/sections/home/Services";
import { Works } from "@/components/sections/home/Works";
import { Worries } from "@/components/sections/home/Worries";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Worries />
      <Services />
      <Works />
      <ColorCheck />
      <ProcessSummary />
      <FinalCta />
    </>
  );
}

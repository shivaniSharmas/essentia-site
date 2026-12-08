
import { Hero } from "@/components/Home/Hero";
import { TreatmentsSection } from "@/components/Home/treatments-section";
import { AboutSection } from "@/components/Home/about-section";
import { ContactSection } from "@/components/Home/contact-section";




export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ee] text-[#263a33]">
     
      <Hero />
      <TreatmentsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
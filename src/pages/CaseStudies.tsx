import { Navbar } from "@/components/Navbar";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const CaseStudies = () => (
  <>
    <Navbar />
    <main className="pt-16">
      <div className="py-16 px-6 text-center">
        <span className="text-xs font-mono text-primary tracking-widest uppercase">Case Studies</span>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
          Deep Dives Into Results
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Problem → Solution → Result. Real projects with measurable outcomes.
        </p>
      </div>
      <CaseStudiesSection showAll />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default CaseStudies;

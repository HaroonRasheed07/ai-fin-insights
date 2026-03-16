import { Navbar } from "@/components/Navbar";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

const CaseStudies = () => (
  <>
    <SEOHead
      title="AI Financial Analytics Case Studies — Real Results & ROI"
      description="Detailed case studies: AI stock prediction with 94% accuracy, crypto sentiment engines, automated financial dashboards. Problem → Solution → Result."
      canonical="/case-studies"
      keywords="AI trading case study, stock prediction results, crypto forecasting accuracy, financial dashboard ROI, machine learning trading results"
    />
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

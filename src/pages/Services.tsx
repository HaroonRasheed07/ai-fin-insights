import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Services = () => (
  <>
    <Navbar />
    <main className="pt-16">
      <div className="py-16 px-6 text-center">
        <span className="text-xs font-mono text-primary tracking-widest uppercase">What I Build</span>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
          AI Financial Engineering Services
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          End-to-end AI solutions for financial analysis, prediction, and automation.
        </p>
      </div>
      <ServicesSection showAll />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Services;

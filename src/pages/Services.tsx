import { Navbar } from "@/components/Navbar";
import { ServicesSection } from "@/components/ServicesSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

const Services = () => (
  <>
    <SEOHead
      title="AI Financial Analytics Services — Stock Prediction, Crypto Forecasting, Dashboards"
      description="Expert AI services: stock market prediction systems, crypto forecasting, financial dashboards, time series models, data automation. Starting at $120."
      canonical="/services"
      keywords="AI stock prediction service, hire AI developer, financial forecasting service, machine learning trading, crypto analysis tool, Python financial automation"
    />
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

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LeadMagnetSection } from "@/components/LeadMagnetSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Haroon — AI Financial Analytics & Market Prediction",
  description: "I build AI-powered stock market prediction systems, crypto forecasting tools, and automated financial dashboards. Hire an expert AI developer starting at $120.",
  email: "haroonchoudhary2322@gmail.com",
  url: "https://ai-fin-insights.vercel.app",
  priceRange: "$120-$2000+",
  areaServed: "Worldwide",
  sameAs: [
    "https://github.com/HaroonRasheed07",
    "https://www.fiverr.com/users/haroon_ch07/manage_gigs",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Financial Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stock Market Prediction Systems" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Crypto Forecasting Tools" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Financial Dashboards" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Time Series Forecasting" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Financial Data Automation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Model Fine-Tuning" } },
    ],
  },
};

const Index = () => (
  <>
    <SEOHead
      title="Haroon — AI Stock Prediction, Financial Analytics & Market Forecasting"
      description="I build AI-powered stock market prediction systems, crypto forecasting tools, and financial dashboards. LSTM, Transformer, NLP models. Hire from $120."
      canonical="/"
      keywords="AI stock prediction, financial forecasting, machine learning trading systems, crypto market analytics, stock analysis dashboard, AI financial analytics, hire AI developer, Python trading dashboard"
      jsonLd={homepageJsonLd}
    />
    <Navbar />
    <main>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <CaseStudiesSection />
      <TestimonialsSection />
      <LeadMagnetSection />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Index;

import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";

const Portfolio = () => (
  <>
    <SEOHead
      title="AI Trading & Analytics Portfolio — Stock Prediction Dashboards & Crypto Tools"
      description="Portfolio of AI-powered financial systems: stock prediction dashboards, crypto analysis tools, Monte Carlo simulations, sentiment analysis, and real estate analytics."
      canonical="/portfolio"
      keywords="AI stock dashboard portfolio, crypto analysis tool, financial prediction project, Monte Carlo simulation, sentiment analysis system"
    />
    <Navbar />
    <main className="pt-16">
      <div className="py-16 px-6 text-center">
        <span className="text-xs font-mono text-primary tracking-widest uppercase">Portfolio</span>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
          Selected Systems & Tools
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Production-ready AI systems built for traders, funds, and financial institutions.
        </p>
      </div>
      <PortfolioSection showAll />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Portfolio;

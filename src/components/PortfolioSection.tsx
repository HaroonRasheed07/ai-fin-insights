import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "LSTM Stock Prediction Dashboard",
    desc: "Real-time time-series forecasting using Python & TensorFlow. 94% directional accuracy on blue-chip stocks.",
    tech: ["Python", "TensorFlow", "FastAPI", "React"],
    price: "$250+",
    category: "Stock Analysis",
  },
  {
    title: "Crypto Sentiment Engine",
    desc: "NLP pipeline processing 10k+ social signals/min to predict volatility spikes in BTC/ETH markets.",
    tech: ["PyTorch", "NLP", "Redis", "Twitter API"],
    price: "$180+",
    category: "Crypto",
  },
  {
    title: "Monte Carlo Stock Forecasting",
    desc: "Advanced Monte Carlo simulation for portfolio risk analysis and stock price probability distributions.",
    tech: ["Python", "NumPy", "Matplotlib", "Pandas"],
    price: "$200+",
    category: "Risk Analysis",
  },
  {
    title: "Financial Sentiment Analyzer",
    desc: "Real-time sentiment analysis of financial news and social media for market direction prediction.",
    tech: ["BERT", "Python", "Flask", "PostgreSQL"],
    price: "$220+",
    category: "NLP",
  },
  {
    title: "Real Estate Market Dashboard",
    desc: "Interactive analytics dashboard for real estate market trends, pricing, and investment opportunities.",
    tech: ["React", "D3.js", "Python", "SQL"],
    price: "$180+",
    category: "Dashboards",
  },
  {
    title: "Automated Alpha Screener",
    desc: "Multi-factor fundamental analysis automation with custom Excel/Python reporting pipeline.",
    tech: ["Excel VBA", "Pandas", "SQL", "Power BI"],
    price: "$120+",
    category: "Automation",
  },
];

export const PortfolioSection = ({ showAll = false }: { showAll?: boolean }) => {
  const displayed = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="portfolio" className="py-24 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <span className="text-xs font-mono text-primary tracking-widest uppercase">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">Selected Systems</h2>
            <p className="text-muted-foreground">Production-ready financial tools & AI systems.</p>
          </div>
          <span className="text-xs font-mono text-muted-foreground">SORT BY: RECENT</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-surface shadow-depth hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-40 mb-6 rounded-lg bg-background/50 overflow-hidden flex items-center justify-center relative">
                <div className="absolute inset-0 bg-grid opacity-30 group-hover:opacity-60 transition-opacity" />
                <span className="text-xs font-mono text-muted-foreground z-10">{p.category}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {p.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-primary font-mono font-bold">{p.price}</span>
                <a
                  href="https://www.fiverr.com/users/haroon_ch07/manage_gigs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
                >
                  Details <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { Brain, TrendingUp, BarChart3, Clock, Database, Cpu } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Stock Market Prediction Systems",
    desc: "LSTM & transformer-based models for directional forecasting with 94% accuracy on blue-chip equities.",
    tech: ["Python", "TensorFlow", "LSTM"],
    result: "94% directional accuracy",
    price: "$250+",
  },
  {
    icon: Brain,
    title: "Crypto Forecasting Tools",
    desc: "NLP-powered sentiment engines processing 10k+ social signals/min to predict BTC/ETH volatility.",
    tech: ["PyTorch", "NLP", "Redis"],
    result: "Real-time signal processing",
    price: "$180+",
  },
  {
    icon: BarChart3,
    title: "AI Financial Dashboards",
    desc: "Interactive dashboards with real-time data feeds, custom KPIs, and automated reporting.",
    tech: ["React", "D3.js", "FastAPI"],
    result: "60% faster decision-making",
    price: "$200+",
  },
  {
    icon: Clock,
    title: "Time Series Forecasting",
    desc: "Advanced ARIMA, Prophet, and deep learning models for revenue and market forecasting.",
    tech: ["Prophet", "Pandas", "Scikit-learn"],
    result: "Sub-2% MAE on benchmarks",
    price: "$150+",
  },
  {
    icon: Database,
    title: "Financial Data Automation",
    desc: "End-to-end pipelines: data scraping, cleaning, analysis, and Excel/PDF report generation.",
    tech: ["Excel VBA", "Pandas", "SQL"],
    result: "10x faster reporting",
    price: "$120+",
  },
  {
    icon: Cpu,
    title: "AI Model Fine-Tuning",
    desc: "Custom fine-tuning of LLMs and ML models on your proprietary financial datasets.",
    tech: ["HuggingFace", "LoRA", "Python"],
    result: "Domain-specific accuracy boost",
    price: "$300+",
  },
];

export const ServicesSection = ({ showAll = false }: { showAll?: boolean }) => {
  const displayed = showAll ? services : services.slice(0, 3);

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Services</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Financial Engineering Solutions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Production-ready AI systems for traders, funds, and financial institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-surface shadow-depth hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {s.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <div className="text-xs text-primary font-mono mb-4">↑ {s.result}</div>
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-primary font-mono font-bold">{s.price}</span>
                <a
                  href="https://www.fiverr.com/users/haroon_ch07/manage_gigs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
                >
                  Order →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    title: "AI Stock Prediction Dashboard",
    problem: "A hedge fund needed real-time directional forecasting for blue-chip equities but relied on lagging indicators.",
    solution: "Built an LSTM-based prediction system with technical indicators and sentiment analysis pipeline processing financial news.",
    result: "94% directional accuracy with 60% faster decision-making. Portfolio returns improved by 18% in the first quarter.",
    tech: ["Python", "TensorFlow", "LSTM", "FastAPI", "Sentiment Analysis"],
  },
  {
    title: "Crypto Volatility Prediction Engine",
    problem: "A crypto trading firm couldn't predict sudden volatility spikes, leading to significant drawdowns.",
    solution: "Deployed an NLP sentiment engine processing 10k+ social signals/minute combined with on-chain analytics.",
    result: "Predicted 87% of major volatility events 2-4 hours before occurrence. Reduced portfolio drawdown by 35%.",
    tech: ["PyTorch", "NLP", "Redis", "On-Chain Analytics", "Twitter API"],
  },
  {
    title: "Automated Financial Reporting System",
    problem: "A financial advisory firm spent 40+ hours/week on manual Excel reporting and data aggregation.",
    solution: "Created an end-to-end automation pipeline: data scraping, cleaning, analysis, and PDF/Excel report generation.",
    result: "Reduced reporting time by 90%. Team reallocated 36 hours/week to client-facing activities. ROI within 2 weeks.",
    tech: ["Python", "Pandas", "Excel VBA", "SQL", "Power BI"],
  },
];

export const CaseStudiesSection = ({ showAll = false }: { showAll?: boolean }) => {
  const displayed = showAll ? caseStudies : caseStudies.slice(0, 2);

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Case Studies</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Problem → Solution → Result
          </h2>
          <p className="text-muted-foreground">Deep dives into real client projects and outcomes.</p>
        </div>

        <div className="space-y-8">
          {displayed.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-8 rounded-xl bg-surface shadow-depth"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">{cs.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-xs font-mono text-destructive mb-2 uppercase tracking-widest">Problem</div>
                  <p className="text-sm text-muted-foreground">{cs.problem}</p>
                </div>
                <div>
                  <div className="text-xs font-mono text-accent mb-2 uppercase tracking-widest">Solution</div>
                  <p className="text-sm text-muted-foreground">{cs.solution}</p>
                </div>
                <div>
                  <div className="text-xs font-mono text-primary mb-2 uppercase tracking-widest">Result</div>
                  <p className="text-sm text-muted-foreground">{cs.result}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/50">
                {cs.tech.map((t) => (
                  <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-secondary text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-10">
            <a
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
            >
              View All Case Studies <ArrowRight size={14} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

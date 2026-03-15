import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "James W.",
    role: "Hedge Fund Manager",
    text: "Haroon's LSTM prediction model transformed our trading strategy. The 94% accuracy rate on blue-chip forecasts is remarkable. Highly recommended for serious traders.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "Crypto Trading Firm CEO",
    text: "The sentiment engine Haroon built for us predicted major volatility events hours in advance. Our drawdowns decreased by 35%. Worth every penny.",
    rating: 5,
  },
  {
    name: "Michael T.",
    role: "Financial Advisor",
    text: "The automation system saved our team 36 hours per week. ROI was achieved within two weeks. Haroon's expertise in financial data is unmatched.",
    rating: 5,
  },
];

export const TestimonialsSection = () => (
  <section className="py-24 px-6 bg-surface/30">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-xs font-mono text-primary tracking-widest uppercase">Testimonials</span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
          Client Reviews
        </h2>
        <p className="text-muted-foreground">What traders and firms say about my systems.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-surface shadow-depth"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, si) => (
                <Star key={si} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mb-6 italic">"{t.text}"</p>
            <div>
              <div className="text-sm font-semibold text-foreground">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SEOHead } from "@/components/SEOHead";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    slug: "ai-stock-market-prediction",
    title: "How AI Predicts Stock Markets in 2025",
    excerpt: "Deep learning models like LSTM and Transformers are revolutionizing how traders forecast market direction. Here's what's actually working.",
    category: "AI Trading",
    readTime: "8 min",
    date: "Mar 2025",
  },
  {
    slug: "ml-models-financial-forecasting",
    title: "Best Machine Learning Models for Financial Forecasting",
    excerpt: "A comprehensive comparison of ARIMA, Prophet, LSTM, and Transformer models for time-series financial prediction.",
    category: "Machine Learning",
    readTime: "12 min",
    date: "Feb 2025",
  },
  {
    slug: "python-trading-dashboard",
    title: "Building Trading Dashboards with Python & React",
    excerpt: "Step-by-step guide to creating real-time financial dashboards that process live market data feeds.",
    category: "Development",
    readTime: "10 min",
    date: "Jan 2025",
  },
  {
    slug: "ai-tools-for-traders",
    title: "Top AI Tools Every Serious Trader Needs in 2025",
    excerpt: "From sentiment analysis to automated screeners — the essential AI toolkit for modern trading.",
    category: "Tools",
    readTime: "6 min",
    date: "Dec 2024",
  },
  {
    slug: "crypto-prediction-ml",
    title: "Crypto Market Prediction with Machine Learning",
    excerpt: "How NLP-powered sentiment engines and on-chain analytics predict BTC/ETH volatility spikes.",
    category: "Crypto",
    readTime: "9 min",
    date: "Nov 2024",
  },
];

const Blog = () => (
  <>
    <SEOHead
      title="AI Trading & Financial Analytics Blog — Research, Guides & Insights"
      description="Expert articles on AI stock prediction, machine learning financial forecasting, Python trading dashboards, and crypto analytics. Learn how AI is transforming trading."
      canonical="/blog"
      keywords="AI trading blog, stock prediction articles, machine learning finance, Python trading guide, crypto ML prediction"
    />
    <Navbar />
    <main className="pt-16">
      <div className="py-16 px-6 text-center">
        <span className="text-xs font-mono text-primary tracking-widest uppercase">Blog</span>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
          Insights & Research
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Technical articles on AI, machine learning, and financial engineering.
        </p>
      </div>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="group block p-6 rounded-xl bg-surface shadow-depth hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-mono px-2 py-1 rounded bg-primary/10 text-primary">{post.category}</span>
                  <span className="text-xs text-muted-foreground font-mono">{post.date}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={10} /> {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Read Article <ArrowRight size={12} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default Blog;

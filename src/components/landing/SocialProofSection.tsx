import { motion } from "framer-motion";
import { Star, Clock, Zap, Users } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, Nexus Labs",
    quote: "My AI Twin handles 80% of my inbox. I finally have time to think strategically again.",
  },
  {
    name: "Marcus Rivera",
    role: "Content Creator, 2M followers",
    quote: "My community can't tell the difference. Engagement went up 300% since deploying my twin.",
  },
  {
    name: "Elena Kowalski",
    role: "VP Sales, CloudScale",
    quote: "Our sales team's response time dropped from 4 hours to 2 minutes. Pipeline is exploding.",
  },
];

const metrics = [
  { icon: Clock, value: "20+", label: "Hours saved per week" },
  { icon: Zap, value: "50x", label: "Faster responses" },
  { icon: Users, value: "10K+", label: "Active twins deployed" },
];

const SocialProofSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="container px-4">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-20">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center glass rounded-2xl p-6"
            >
              <m.icon className="w-6 h-6 text-neon-blue mx-auto mb-3" />
              <div className="text-3xl font-display font-bold gradient-text mb-1">{m.value}</div>
              <div className="text-sm text-muted-foreground">{m.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Early Adopters <span className="gradient-text">Love It</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-neon-blue text-neon-blue" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div>
                <p className="font-display font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;

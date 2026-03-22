import { motion } from "framer-motion";
import { Briefcase, Video, TrendingUp } from "lucide-react";

const useCases = [
  {
    icon: Briefcase,
    title: "Founders & CEOs",
    description: "Scale your presence across investor calls, team updates, and customer outreach.",
    stat: "3x faster response time",
  },
  {
    icon: Video,
    title: "Creators & Influencers",
    description: "Engage your community 24/7 without sacrificing your creative time.",
    stat: "10x more engagement",
  },
  {
    icon: TrendingUp,
    title: "Sales Teams",
    description: "Personalized outreach at scale. Every lead gets your best pitch.",
    stat: "40% more conversions",
  },
];

const UseCasesSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-neon-blue/3 blur-[150px]" />
      </div>
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Who's <span className="gradient-text">Cloning</span> Themselves?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {useCases.map((uc, i) => (
            <motion.div
              key={uc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 hover-glow group"
            >
              <div className="w-14 h-14 rounded-xl bg-neon-blue/10 flex items-center justify-center mb-5 group-hover:glow-blue transition-all">
                <uc.icon className="w-7 h-7 text-neon-blue" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{uc.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{uc.description}</p>
              <div className="text-sm font-medium gradient-text">{uc.stat}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;

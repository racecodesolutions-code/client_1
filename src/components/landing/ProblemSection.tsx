import { motion } from "framer-motion";
import { Clock, MessageSquare, BrainCog } from "lucide-react";

const problems = [
  {
    icon: MessageSquare,
    title: "Drowning in Messages",
    description: "Hundreds of DMs, emails, and comments pile up daily. You can't reply to everyone.",
  },
  {
    icon: Clock,
    title: "Zero Time Left",
    description: "Between calls, content, and meetings — there's nothing left for deep work.",
  },
  {
    icon: BrainCog,
    title: "Burnout is Real",
    description: "You're the bottleneck. Every interaction requires your brain, your energy, your time.",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
            You Don't <span className="gradient-text">Scale</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            You're one person. The world demands a thousand of you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 text-center hover-glow group"
            >
              <div className="w-14 h-14 rounded-xl bg-neon-purple/10 flex items-center justify-center mx-auto mb-5 group-hover:glow-purple transition-all">
                <p.icon className="w-7 h-7 text-neon-purple" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{p.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

import { motion } from "framer-motion";
import { Brain, Database, Globe, Mic } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Personality Training",
    description: "Learns your unique voice, humor, and communication patterns from your data.",
  },
  {
    icon: Database,
    title: "Memory System",
    description: "Remembers past conversations, context, and relationships — just like you.",
  },
  {
    icon: Globe,
    title: "Multi-Platform Replies",
    description: "Responds across email, social media, chat apps, and more — seamlessly.",
  },
  {
    icon: Mic,
    title: "Voice & Text Adaptation",
    description: "Switches between formal, casual, and creative tones based on context.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-purple/5 blur-[150px]" />
      </div>
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Built to Be <span className="gradient-text">Indistinguishable</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every detail designed to make your AI Twin feel authentically you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 hover-glow group cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/15 to-neon-purple/15 flex items-center justify-center mb-5 group-hover:from-neon-blue/25 group-hover:to-neon-purple/25 transition-all">
                <f.icon className="w-6 h-6 text-neon-blue" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

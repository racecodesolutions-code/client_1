import { motion } from "framer-motion";
import { Upload, Cpu, Rocket } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Your Data",
    description: "Connect your messages, emails, social media posts, and writing samples.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Train Your Model",
    description: "Our AI analyzes your communication style, knowledge, and personality traits.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Deploy Your Twin",
    description: "Your AI Twin goes live — responding, writing, and engaging as you.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Three Steps to <span className="gradient-text">Clone Yourself</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-gradient-to-r from-neon-blue/30 to-transparent" />
              )}
              <div className="w-20 h-20 rounded-2xl glass glow-blue flex items-center justify-center mx-auto mb-6 relative">
                <s.icon className="w-8 h-8 text-neon-blue" />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-xs font-bold text-primary-foreground font-display">
                  {s.step}
                </span>
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

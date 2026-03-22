import { motion } from "framer-motion";
import { Sparkles, Mail, MessageCircle, Share2 } from "lucide-react";

const SolutionSection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-96 bg-neon-blue/3 blur-[150px]" />
      </div>
      <div className="container px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 text-neon-blue text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" /> The Solution
            </div>
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 leading-tight">
              An AI Trained to Be{" "}
              <span className="gradient-text">You</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Your AI Twin learns your personality, tone, knowledge, and communication style. It responds to messages, writes content, and engages — exactly like you would.
            </p>
            <div className="space-y-4">
              {[
                { icon: MessageCircle, text: "Works in chats & DMs" },
                { icon: Mail, text: "Handles emails automatically" },
                { icon: Share2, text: "Engages on social media" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-neon-blue/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-neon-blue" />
                  </div>
                  <span className="text-foreground/90">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 glow-blue"
          >
            <div className="space-y-4">
              {[
                { sender: "Client", msg: "Hey, can we schedule a call this week?", align: "left" as const },
                { sender: "Your AI Twin", msg: "Absolutely! I have availability on Thursday at 2pm or Friday at 10am. Which works better for you?", align: "right" as const },
                { sender: "Client", msg: "Thursday 2pm is perfect!", align: "left" as const },
                { sender: "Your AI Twin", msg: "Great, I'll send over the invite. Looking forward to it! 🚀", align: "right" as const },
              ].map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className={`flex ${m.align === "right" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    m.align === "right"
                      ? "bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/20"
                      : "bg-muted/50 border border-border/50"
                  }`}>
                    <p className="text-xs text-muted-foreground mb-1 font-medium">{m.sender}</p>
                    <p className="text-sm text-foreground/90">{m.msg}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;

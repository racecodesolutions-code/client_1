import { motion } from "framer-motion";
import { useState } from "react";
import { User, Bot, Send } from "lucide-react";

const humanResponses: Record<string, string> = {
  "Hey, loved your latest article!": "Thanks so much! Really appreciate you reading it. Took me a while to get the tone right on that one.",
  "Can you help with our project?": "I'd love to! Let me check my schedule this week and get back to you with some time slots.",
  "What's your take on AI?": "Honestly? It's the most transformative tech since the internet. But we need to be intentional about how we use it.",
};

const aiResponses: Record<string, string> = {
  "Hey, loved your latest article!": "Thank you! That means a lot — I spent quite a bit of time refining the tone. Glad it resonated with you! 🙏",
  "Can you help with our project?": "Absolutely! I'd love to help. Let me pull up my availability — I have openings Thursday and Friday. Want me to send a calendar invite?",
  "What's your take on AI?": "I believe AI is the most transformative technology since the internet. The key is being intentional — using it to augment human creativity, not replace it.",
};

const prompts = Object.keys(humanResponses);

const DemoSection = () => {
  const [isAI, setIsAI] = useState(true);
  const [activePrompt, setActivePrompt] = useState(prompts[0]);

  const responses = isAI ? aiResponses : humanResponses;

  return (
    <section className="py-24 sm:py-32 relative">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            Can You Tell the <span className="gradient-text">Difference</span>?
          </h2>
          <p className="text-muted-foreground text-lg">Toggle between human and AI responses</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          {/* Toggle */}
          <div className="flex justify-center mb-8">
            <div className="glass rounded-full p-1 flex gap-1">
              <button
                onClick={() => setIsAI(false)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  !isAI ? "bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-4 h-4" /> You
              </button>
              <button
                onClick={() => setIsAI(true)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  isAI ? "bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Bot className="w-4 h-4" /> AI Twin
              </button>
            </div>
          </div>

          {/* Chat window */}
          <div className="glass rounded-2xl overflow-hidden glow-blue">
            <div className="border-b border-border/30 px-6 py-4 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-neon-blue/40" />
              <div className="w-3 h-3 rounded-full bg-neon-purple/40" />
              <span className="ml-2 text-sm text-muted-foreground font-medium">
                {isAI ? "AI Twin" : "You"} — Live Chat
              </span>
            </div>

            <div className="p-6 space-y-4 min-h-[200px]">
              {/* Incoming message */}
              <div className="flex justify-start">
                <div className="bg-muted/50 border border-border/50 rounded-2xl px-4 py-3 max-w-[80%]">
                  <p className="text-xs text-muted-foreground mb-1">Someone</p>
                  <p className="text-sm">{activePrompt}</p>
                </div>
              </div>

              {/* Response */}
              <motion.div
                key={`${isAI}-${activePrompt}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/20 rounded-2xl px-4 py-3 max-w-[80%]">
                  <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    {isAI ? <><Bot className="w-3 h-3" /> AI Twin</> : <><User className="w-3 h-3" /> You</>}
                  </p>
                  <p className="text-sm">{responses[activePrompt]}</p>
                </div>
              </motion.div>
            </div>

            {/* Prompt selector */}
            <div className="border-t border-border/30 px-6 py-4">
              <p className="text-xs text-muted-foreground mb-3">Try different messages:</p>
              <div className="flex flex-wrap gap-2">
                {prompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => setActivePrompt(p)}
                    className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                      activePrompt === p
                        ? "bg-neon-blue/20 text-neon-blue border border-neon-blue/30"
                        : "bg-muted/30 text-muted-foreground border border-border/30 hover:text-foreground"
                    }`}
                  >
                    <Send className="w-3 h-3 inline mr-1" />{p.slice(0, 30)}...
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoSection;

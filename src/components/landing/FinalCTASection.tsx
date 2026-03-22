import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const FinalCTASection = () => {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-blue/5 blur-[200px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[150px]" />
      </div>

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-neon-blue" />
            <span className="text-sm text-muted-foreground">Limited Early Access</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            Start Cloning Yourself{" "}
            <span className="gradient-text">Today</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            The future belongs to those who scale themselves. Don't get left behind — let your AI Twin do the heavy lifting.
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground font-display font-semibold text-lg px-10 py-7 rounded-xl hover-glow glow-blue"
          >
            Clone Yourself Now <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <p className="text-sm text-muted-foreground mt-6">
            Free to start • No credit card required • Setup in 5 minutes
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;

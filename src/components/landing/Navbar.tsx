import { motion } from "framer-motion";
import { Bot, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-neon-blue" />
          <span className="font-display font-bold text-lg">AI Twin</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Features", "How it Works", "Pricing"].map((item) => (
            <a key={item} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </a>
          ))}
        </div>

        <Button
          size="sm"
          className="bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground font-display font-medium rounded-lg hover-glow"
        >
          Get Started <ArrowRight className="ml-1 w-4 h-4" />
        </Button>
      </div>
    </motion.nav>
  );
};

export default Navbar;

import { Bot } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-12">
      <div className="container px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-neon-blue" />
            <span className="font-display font-bold">AI Twin</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 AI Twin. The future of digital identity.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

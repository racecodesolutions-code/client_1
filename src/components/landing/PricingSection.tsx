import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Get started with your AI Twin",
    features: ["Basic personality training", "50 responses/month", "1 platform", "Text only"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    description: "For creators and professionals",
    features: ["Advanced personality AI", "Unlimited responses", "5 platforms", "Voice + text", "Memory system", "Priority training"],
    highlight: true,
  },
  {
    name: "Business",
    price: "$99",
    period: "/mo",
    description: "For teams and enterprises",
    features: ["Everything in Pro", "Team twins (up to 10)", "API access", "Custom integrations", "Dedicated support", "Analytics dashboard"],
    highlight: false,
  },
];

const PricingSection = () => {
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
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg">Start free. Scale when you're ready.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-2xl p-8 relative ${
                p.highlight
                  ? "glass glow-blue border border-neon-blue/30 scale-105"
                  : "glass"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground text-xs font-bold px-4 py-1 rounded-full font-display">
                  Most Popular
                </div>
              )}
              <h3 className="font-display font-semibold text-xl mb-1">{p.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{p.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-display font-bold">{p.price}</span>
                {p.period && <span className="text-muted-foreground">{p.period}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-neon-blue flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full rounded-xl font-display font-medium ${
                  p.highlight
                    ? "bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground hover-glow"
                    : "glass border-border/50 text-foreground hover:bg-muted/30"
                }`}
                variant={p.highlight ? "default" : "outline"}
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

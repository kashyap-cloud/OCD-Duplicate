// @ts-nocheck
import { motion } from "framer-motion";
import { Brain, Heart, Sparkles, Shield } from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "Calms the Mind",
    description: "Quiets racing thoughts and mental chatter, creating space for clarity and peace.",
  },
  {
    icon: Shield,
    title: "Reduces Worry",
    description: "Eases anxiety and stress by shifting focus from fear to warmth and connection.",
  },
  {
    icon: Heart,
    title: "Builds Self-Compassion",
    description: "Replaces self-criticism with kindness, nurturing a healthier relationship with yourself.",
  },
  {
    icon: Sparkles,
    title: "Emotional Balance",
    description: "Cultivates resilience and steadiness, helping you navigate life's ups and downs.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-primary font-medium tracking-wide uppercase text-sm mb-4">
            Why Practice Metta
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Benefits of Loving-Kindness
          </h2>
          <p className="text-muted-foreground text-lg">
            Regular practice transforms how you relate to yourself and others, 
            creating ripples of compassion in your daily life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="gradient-card rounded-2xl p-6 shadow-soft hover:shadow-glow transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

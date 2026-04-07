// @ts-nocheck
import { motion } from "framer-motion";
import { Flower2, Sun } from "lucide-react";

const ReflectionSection = () => {
  return (
    <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-[5%] w-96 h-96 rounded-full bg-primary/5 blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-[5%] w-80 h-80 rounded-full bg-warmth/5 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-warmth/10 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ rotate: { duration: 6, repeat: Infinity } }}
          >
            <Flower2 className="w-10 h-10 text-warmth" />
          </motion.div>

          <motion.span
            className="inline-block text-primary font-medium tracking-wide uppercase text-sm mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Closing Reflection
          </motion.span>

          <motion.h2
            className="font-serif text-3xl md:text-4xl text-foreground mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Carry Kindness With You
          </motion.h2>

          <motion.div
            className="bg-card rounded-3xl p-8 md:p-12 shadow-soft text-left space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-lg text-foreground/80 leading-relaxed">
              Take a moment to notice how you feel. Perhaps there's a warmth in your chest, 
              a softness in your face, or simply a quiet stillness. Whatever you notice is perfect.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              Loving-kindness doesn't end when the meditation does. As you move through your day, 
              look for small moments to offer this same warmth—a smile to a stranger, patience with 
              yourself when things go wrong, understanding toward someone who frustrates you.
            </p>

            <div className="bg-secondary/50 rounded-2xl p-6 border border-primary/10">
              <div className="flex items-start gap-4">
                <Sun className="w-6 h-6 text-warmth flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif text-lg text-foreground mb-2">
                    Daily Practice Tip
                  </h4>
                  <p className="text-muted-foreground">
                    Try offering loving-kindness phrases during everyday moments—while waiting 
                    in line, before sleep, or when you first wake up. Even a few minutes can 
                    shift your entire day.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-lg text-foreground/80 leading-relaxed italic">
              Remember: You are worthy of the same kindness you so freely give to others. 
              May you be well. May you be at peace.
            </p>
          </motion.div>

          <motion.p
            className="mt-10 text-muted-foreground"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Thank you for practicing with us. 🙏
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ReflectionSection;

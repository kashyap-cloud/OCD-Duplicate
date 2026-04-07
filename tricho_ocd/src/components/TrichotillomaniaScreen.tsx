import { motion } from "framer-motion";
import { Heart, ChevronLeft } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" as const },
  }),
};

interface PointCardProps {
  icon: string;
  text: string;
  index: number;
  variant?: "coral" | "lavender";
}

const PointCard = ({ icon, text, index, variant = "coral" }: PointCardProps) => (
  <motion.div
    custom={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className={`flex items-start gap-3 rounded-2xl px-4 py-3.5 ${
      variant === "lavender" ? "bg-lavender" : "bg-coral"
    }`}
  >
    <span className="mt-0.5 text-xl leading-none shrink-0">{icon}</span>
    <p className="text-sm leading-relaxed text-foreground">{text}</p>
  </motion.div>
);

const TrichotillomaniaScreen = () => {
  return (
    <div
    className="w-[375px] max-h-[812px] overflow-y-auto rounded-[2rem] shadow-2xl [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      style={{
        background:
          "linear-gradient(180deg, hsl(25 60% 95%) 0%, hsl(270 25% 95%) 50%, hsl(25 40% 96%) 100%)",
      }}
    >
      <div className="px-6 py-8 space-y-6">
        {/* Back button */}
        <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors -mb-2">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>

        {/* Top icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="w-16 h-16 rounded-full bg-coral flex items-center justify-center">
            <Heart className="w-8 h-8 text-primary" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-center space-y-1"
        >
          <h1 className="font-display text-2xl font-semibold text-foreground">
            What is Trichotillomania?
          </h1>
          <p className="text-xs text-muted-foreground tracking-wide">
            trik-oh-till-oh-MAY-nee-ah
          </p>
        </motion.div>

        {/* Intro line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display italic text-lg leading-relaxed text-center text-primary"
        >
          You're not doing it on purpose. You're not 'just a habit.'
          <br />
          And you are definitely not alone.
        </motion.p>

        {/* Body 1 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm leading-relaxed text-foreground/85"
        >
          Trichotillomania is a condition where a person feels powerful, often
          irresistible urges to pull out their own hair — from the scalp,
          eyebrows, eyelashes, or anywhere else on the body. For some it happens
          consciously, for others it happens almost automatically without even
          realising it. Either way, it's not a choice and it's not a character
          flaw.
        </motion.p>

        {/* Section 1 */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-secondary-foreground">
            What does it feel like?
          </h2>
          <div className="space-y-2.5">
            <PointCard icon="😔" text="A building tension or restlessness just before pulling" index={0} variant="lavender" />
            <PointCard icon="😌" text="A brief sense of relief or release when pulling happens" index={1} variant="lavender" />
            <PointCard icon="😞" text="Guilt, shame or distress shortly after" index={2} variant="lavender" />
            <PointCard icon="🔁" text="The cycle then repeats itself" index={3} variant="lavender" />
          </div>
        </div>

        {/* Section 2 */}
        <div className="space-y-3">
          <h2 className="font-display text-base font-semibold text-secondary-foreground">
            It shows up differently for everyone:
          </h2>
          <div className="space-y-2.5">
            <PointCard icon="💇" text="Hair pulling from the scalp, eyebrows or eyelashes" index={0} />
            <PointCard icon="💅" text="Nail biting or picking at the skin" index={1} />
            <PointCard icon="🔄" text="Sometimes automatic (while watching TV or reading)" index={2} />
            <PointCard icon="🎯" text="Sometimes focused (deliberate, ritualistic)" index={3} />
          </div>
        </div>

        {/* Body 2 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm leading-relaxed text-foreground/85"
        >
          Trichotillomania is classified as a Body-Focused Repetitive Behaviour
          (BFRB). It often begins in childhood or adolescence and tends to get
          more intense during times of stress, boredom or emotional overwhelm.
          Many people spend years feeling ashamed without ever knowing there's a
          name for what they experience — or that help exists.
        </motion.p>

        {/* Closing card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-highlight px-5 py-5 border border-border"
        >
          <p className="text-sm leading-relaxed text-foreground font-medium">
            Your brain has learned that pulling brings relief. But that relief is
            temporary — and the cycle always comes back. The good news is that
            with the right tools and practice, you can gently interrupt this
            pattern and build a new relationship with these urges. 💙
          </p>
        </motion.div>

        <div className="h-4" />
      </div>
    </div>
  );
};

export default TrichotillomaniaScreen;

import { ArrowLeft, RefreshCw, Droplets, MessageCircle, MessagesSquare, Ban } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from "@/assets/contamination-hero.png";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";

const keyPoints = [
  {
    icon: RefreshCw,
    text: "The cycle repeats — fear → clean → relief → doubt → repeat",
  },
  {
    icon: Droplets,
    text: "You wash or clean more than needed to feel safe",
  },
  {
    icon: MessageCircle,
    text: 'Your mind keeps saying "what if this is contaminated?"',
  },
  {
    icon: MessagesSquare,
    text: "You may ask others if something is clean or safe",
  },
  {
    icon: Ban,
    text: 'You avoid places, people, or objects that feel "dirty"',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.45, ease: "easeOut" as const },
  }),
};

const ContaminationOCD = () => {
  return (
    <div
      className="mx-auto min-h-screen max-w-[375px] overflow-y-auto"
      style={{ background: "var(--gradient-bg)" }}
    >
      {/* Header */}
      <div className="flex items-center px-5 pt-6 pb-2">
        <button className="rounded-full p-2 transition hover:bg-primary/20">
          <ArrowLeft size={22} className="text-foreground" />
        </button>
      </div>

      {/* Hero illustration */}
      <motion.div
        className="flex justify-center py-2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <img src={heroImg} alt="Gentle hand-washing illustration" className="h-36 w-36 object-contain" />
      </motion.div>

      {/* Content */}
      <div className="px-6 pb-12">
        <motion.h1
          className="mb-3 text-[22px] font-bold leading-snug text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          What is Contamination OCD?
        </motion.h1>

        <motion.p
          className="mb-4 text-[15px] leading-relaxed text-muted-foreground italic"
          style={{ textAlign: "justify" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Everyone cares about cleanliness sometimes — but for some people, it becomes overwhelming.
        </motion.p>

        <motion.p
          className="mb-6 text-[15px] leading-relaxed text-foreground/90"
          style={{ textAlign: "justify" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          Contamination OCD is a form of OCD where your mind gets stuck on the fear of germs, dirt, or getting sick. It's not just about being clean — it's an exhausting cycle where small things like touching a surface, shaking hands, or even thinking about germs can trigger intense worry. You may feel the need to wash, clean, or avoid things to feel safe. But even after doing that, the relief doesn't last long.
        </motion.p>

        <motion.h2
          className="mb-4 text-[17px] font-semibold text-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          What makes it OCD and not just being clean?
        </motion.h2>

        {/* Key point cards */}
        <div className="mb-6 flex flex-col gap-3">
          {keyPoints.map((point, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 rounded-xl bg-card p-4 shadow-card"
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20">
                <point.icon size={18} className="text-primary-foreground/80" />
              </div>
              <p className="text-[14px] leading-snug text-foreground/90">{point.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing */}
        <motion.p
          className="text-[15px] leading-relaxed text-foreground/90"
          style={{ textAlign: "justify" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Your brain is not broken — it's stuck in a loop. Contamination OCD feeds on fear and doubt, and the more you try to feel 100% safe, the stronger it gets. The good news is that with the right tools, you can break this cycle and feel more at ease again. 💙
        </motion.p>
      </div>
    </div>
  );
};

export default ContaminationOCD;

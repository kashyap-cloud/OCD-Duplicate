import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import DrawerIcon from "./illustrations/DrawerIcon";
import drawerIcon from "@/assets/drawer-icon.png";
import CheckCircle from "./illustrations/CheckCircle";

const prompts = [
  "Something from a drawer you haven't opened in months",
  "Something you've been keeping just in case",
  "Something expired, broken, or no longer working",
  "Something you own two or more of",
  "Something that belongs to a past version of you",
];

const thoughts = [
  "What if I need this someday?",
  "I feel guilty letting it go",
  "It might still be useful",
  "I feel okay actually",
  "I'm worried I'll regret it",
];

const feelings = [
  "Lighter",
  "Anxious but okay",
  "Proud",
  "Still unsure — but I did it",
];

const motivationalStatements = [
  "Letting go isn't about losing — it's about making room for what truly matters.",
  "You survived without it today. You'll be okay tomorrow too.",
  "Every item you release is proof you are stronger than your fear.",
  "You are not your belongings. You are so much more.",
  "Small acts of courage, done daily, change everything.",
];

const transition = { duration: 0.6, ease: [0.4, 0, 0.2, 1] };

const ScreenWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={transition}
    className="flex flex-col items-center text-center w-full min-h-screen px-6 pt-6 pb-28"
  >
    {children}
  </motion.div>
);

const BottomButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <div className="fixed bottom-0 left-0 right-0 p-6 flex justify-center">
    <button
      onClick={onClick}
      className="w-full max-w-[343px] py-4 rounded-2xl bg-primary text-primary-foreground font-sans font-semibold text-base tracking-wide transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
    >
      {label}
    </button>
  </div>
);

export default function OneThingOut() {
  const [screen, setScreen] = useState(0);
  const [itemName, setItemName] = useState("");
  const [selectedThoughts, setSelectedThoughts] = useState<string[]>([]);
  const [selectedFeeling, setSelectedFeeling] = useState<string | null>(null);

  const todayPrompt = useMemo(() => {
    const day = new Date().getDate();
    return prompts[day % prompts.length];
  }, []);

  const todayMotivation = useMemo(() => {
    const day = new Date().getDate();
    return motivationalStatements[day % motivationalStatements.length];
  }, []);

  const toggleThought = (t: string) => {
    setSelectedThoughts((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );
  };

  const next = () => setScreen((s) => Math.min(s + 1, 4));

  return (
    <div className="min-h-screen bg-background flex justify-center">
      <div className="w-full max-w-[375px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {screen === 0 && (
            <ScreenWrapper key="welcome">
              {/* Back button */}
              <div className="w-full flex items-center mb-4">
                <button className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors">
                  <ChevronLeft size={24} />
                </button>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center mt-4">
                <img src={drawerIcon} alt="Open box" className="w-24 h-24" />
                <h1 className="font-serif text-3xl font-semibold text-foreground mt-8 leading-tight">
                  One Thing Out
                </h1>
                <p className="font-serif italic text-foreground/80 mt-3 text-base leading-relaxed max-w-[280px]">
                  One item. One day. One small act of letting go.
                </p>
                <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-[260px] opacity-70">
                  Not about decluttering. About practicing the feeling of release.
                </p>
              </div>

              <BottomButton label="I'm Ready →" onClick={next} />
            </ScreenWrapper>
          )}

          {screen === 1 && (
            <ScreenWrapper key="prompt">
              <div className="flex-1 flex flex-col items-center justify-center w-full mt-16">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-8">
                  Today, look for…
                </h2>

                <div className="w-full bg-card rounded-2xl p-6 flex flex-col items-center">
                  <DrawerIcon />
                  <p className="font-serif text-lg text-foreground mt-4 leading-relaxed">
                    "{todayPrompt}"
                  </p>
                </div>

                <p className="text-muted-foreground text-sm mt-6 leading-relaxed max-w-[280px] opacity-70">
                  Don't overthink it. The first thing that comes to mind is usually the right one.
                </p>
              </div>

              <BottomButton label="I Found Something →" onClick={next} />
            </ScreenWrapper>
          )}

          {screen === 2 && (
            <ScreenWrapper key="reflect">
              <div className="flex-1 flex flex-col items-center w-full mt-16">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                  What is it?
                </h2>

                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g. old charger, magazine from 2019"
                  className="w-full bg-card rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted-foreground font-sans text-sm border-2 border-transparent focus:border-primary focus:outline-none transition-colors"
                />

                <AnimatePresence>
                  {itemName.trim().length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="w-full mt-6"
                    >
                      <p className="font-serif text-foreground/80 text-sm mb-4 leading-relaxed">
                        What thought comes up when you think about letting it go?
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        {thoughts.map((t) => {
                          const selected = selectedThoughts.includes(t);
                          return (
                            <button
                              key={t}
                              onClick={() => toggleThought(t)}
                              className={`rounded-xl px-3 py-3 text-sm font-sans leading-snug transition-all duration-300 ${
                                selected
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-card text-foreground"
                              }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>

                      <p className="font-serif italic text-muted-foreground text-xs mt-5 opacity-70 leading-relaxed">
                        Noticing the thought is the practice. You don't have to fix it.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <BottomButton label="I See My Thought → Let It Go" onClick={next} />
            </ScreenWrapper>
          )}

          {screen === 3 && (
            <ScreenWrapper key="closing">
              <div className="flex-1 flex flex-col items-center justify-center w-full mt-16">
                <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                  You Let Something Go Today
                </h2>

                <p className="font-serif italic text-foreground/80 text-sm leading-relaxed max-w-[280px] mb-8">
                  That wasn't just an object. That was you practicing trust — that you'll be okay without it.
                </p>

                <p className="font-serif text-foreground text-base mb-4">
                  How do you feel?
                </p>

                <div className="flex flex-wrap justify-center gap-2.5">
                  {feelings.map((f) => {
                    const selected = selectedFeeling === f;
                    return (
                      <button
                        key={f}
                        onClick={() => setSelectedFeeling(f)}
                        className={`rounded-full px-4 py-2.5 text-sm font-sans transition-all duration-300 ${
                          selected
                            ? "bg-primary text-primary-foreground"
                            : "bg-card text-foreground"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>

                <p className="text-muted-foreground text-sm mt-8 opacity-60">
                  🌿 Day 1 of your practice
                </p>
              </div>

              <BottomButton label="See How Far You've Come →" onClick={next} />
            </ScreenWrapper>
          )}

          {screen === 4 && (
            <ScreenWrapper key="motivation">
              <div className="flex-1 flex flex-col items-center justify-center w-full">
                <CheckCircle />

                <h2 className="font-serif text-2xl font-semibold text-foreground mt-6 mb-5">
                  Every small step counts.
                </h2>

                <p className="font-serif italic text-foreground/80 text-base leading-relaxed max-w-[280px] mb-8">
                  "{todayMotivation}"
                </p>

                <div className="w-full bg-card rounded-2xl p-5">
                  <p className="font-sans text-foreground text-sm">
                    Today's release: 1 item out 🌿
                  </p>
                  <p className="font-sans text-muted-foreground text-sm mt-1">
                    Day 1 streak
                  </p>
                </div>
              </div>

              <BottomButton label="Done for Today" onClick={() => setScreen(0)} />
            </ScreenWrapper>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

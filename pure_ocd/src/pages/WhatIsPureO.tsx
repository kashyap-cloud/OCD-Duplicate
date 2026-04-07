import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import mindPeaceImg from "@/assets/mind-peace.png";

const thoughtCards = [
  { icon: "💭", text: "Sudden, shocking thoughts about harming yourself or someone you love" },
  { icon: "❓", text: "Obsessive doubt about your sexuality or identity" },
  { icon: "😇", text: "Intense guilt about whether you are a good or moral person" },
  { icon: "🌀", text: "Endless questioning about the meaning of life or reality" },
  { icon: "😔", text: "Fear that you may have done something terrible in the past" },
  { icon: "💔", text: "Constant doubt about whether you truly love your partner" },
];

const importantCards = [
  { icon: "🚫", text: "These thoughts are NOT desires or intentions" },
  { icon: "🧠", text: "They are misfires in an overactive brain" },
  { icon: "😌", text: "The more distressing a thought feels, the less likely it reflects who you are" },
  { icon: "🔁", text: "Fighting or analysing the thought only makes it louder" },
];

const KeyPointCard = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex items-start gap-3 rounded-2xl bg-card p-4 shadow-sm border border-border/50">
    <span className="text-2xl flex-shrink-0 mt-0.5">{icon}</span>
    <p className="text-[15px] leading-relaxed text-foreground/85">{text}</p>
  </div>
);

const WhatIsPureO = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-bg)" }}>
      <div className="mx-auto max-w-[375px] min-h-screen pb-12">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center px-4 pt-5 pb-3" style={{ background: "var(--gradient-bg)" }}>
          <button
            onClick={() => navigate(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-card shadow-sm border border-border/50 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>
        </div>

        <div className="px-5 space-y-7">
          {/* Illustration */}
          <div className="flex justify-center">
            <img src={mindPeaceImg} alt="Peaceful mind illustration" className="w-28 h-28 opacity-80" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-foreground tracking-tight text-center">
            What is Pure O OCD?
          </h1>

          {/* Intro line */}
          <p className="text-lg italic leading-relaxed text-center" style={{ color: "hsl(var(--intro-color))" }}>
            "The thoughts feel unbearable. But having them does not make you a bad person — not even close."
          </p>

          {/* Body paragraph 1 */}
          <p className="text-[15px] leading-[1.75] text-muted-foreground">
            Pure O OCD is a form of OCD where the obsessions happen entirely in the mind. Unlike other types of OCD, there are no visible rituals — no washing, no checking, no arranging. Instead the compulsions are mental — replaying thoughts, seeking reassurance, mentally reviewing past events, or trying to neutralise a thought by replacing it with a 'good' one. It is exhausting in a way that is very hard to explain to others.
          </p>

          {/* Subheading 1 */}
          <h2 className="text-lg font-semibold text-foreground/90">
            What kind of thoughts does Pure O bring?
          </h2>

          {/* Thought cards */}
          <div className="space-y-3">
            {thoughtCards.map((card, i) => (
              <KeyPointCard key={i} icon={card.icon} text={card.text} />
            ))}
          </div>

          {/* Subheading 2 */}
          <h2 className="text-lg font-semibold text-foreground/90">
            The important thing to know:
          </h2>

          {/* Important cards */}
          <div className="space-y-3">
            {importantCards.map((card, i) => (
              <KeyPointCard key={i} icon={card.icon} text={card.text} />
            ))}
          </div>

          {/* Body paragraph 2 */}
          <p className="text-[15px] leading-[1.75] text-muted-foreground">
            Pure O OCD is one of the most misunderstood and underdiagnosed forms of OCD. Many people suffer in silence for years, convinced that their thoughts mean something terrible about them. They don't. What makes Pure O OCD so cruel is that it targets the things you care about most — your relationships, your values, your sense of self. That is the nature of OCD, not the nature of you.
          </p>

          {/* Closing card */}
          <div className="rounded-2xl p-5 shadow-sm" style={{ background: "hsl(var(--closing-bg))" }}>
            <p className="text-[15px] leading-[1.8] text-foreground/90 text-center font-medium">
              "Your mind is not your enemy — it's just stuck in a loop. With the right support and tools, you can learn to let these thoughts pass without giving them power. You are so much more than the thoughts your brain throws at you. 💙"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIsPureO;

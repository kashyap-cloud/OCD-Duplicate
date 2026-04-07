// @ts-nocheck
import { useState, useCallback, useMemo } from "react";
import { ChevronLeft, ChevronRight, Brain } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  AnimatePresence,
  PanInfo,
} from "framer-motion";



const SWIPE_THRESHOLD = 80;

function Card({
  tip,
  isTop,
  onSwipe,
  tipNumber,
}: {
  tip: string;
  isTop: boolean;
  onSwipe: () => void;
  tipNumber: number;
}) {
  const { t } = useTranslation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-4, 0, 4]);
  const opacity = useTransform(x, [-300, -100, 0, 100, 300], [0, 1, 1, 1, 0]);

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
        const direction = info.offset.x > 0 ? 1 : -1;
        animate(x, direction * 500, {
          duration: 0.3,
          onComplete: onSwipe,
        });
      } else {
        animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      }
    },
    [x, onSwipe]
  );

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ zIndex: isTop ? 10 : 5 }}
    >
      <motion.div
        className="card-surface w-[85vw] max-w-[420px] rounded-[24px] flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          opacity: isTop ? opacity : 1,
          scale: isTop ? 1 : 0.95,
          boxShadow: isTop
            ? "0 12px 48px -12px rgba(84, 73, 61, 0.1), 0 2px 8px rgba(84, 73, 61, 0.04)"
            : "0 6px 24px -8px rgba(84, 73, 61, 0.06)",
          minHeight: "55vh",
          maxHeight: "65vh",
          cursor: isTop ? "grab" : "default",
          background: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
        }}
        drag={isTop ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragEnd={isTop ? handleDragEnd : undefined}
        whileDrag={{ cursor: "grabbing" }}
        {...(!isTop
          ? {
            animate: { scale: 1 },
            transition: {
              type: "spring",
              stiffness: 200,
              damping: 20,
            },
          }
          : {})}
      >
        {/* Decorative top accent line */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] rounded-b-full"
          style={{
            width: "48px",
            background: "hsl(var(--primary) / 0.4)",
          }}
        />

        {/* Tip number badge */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2">
          <span
            className="text-xs tracking-[0.2em] uppercase text-muted-foreground"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {t('tipBadge')} {tipNumber}
          </span>
        </div>



        {/* Tip text */}
        <div className="px-10 py-12 md:px-14 md:py-16 flex items-center justify-center flex-1">
          <p
            className="text-card-foreground text-center leading-relaxed md:leading-loose select-none"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              fontSize: "clamp(1.2rem, 4.2vw, 1.6rem)",
              fontOpticalSizing: "auto",
            }}
          >
            {tip}
          </p>
        </div>

        {/* Swipe hint at bottom */}
        {isTop && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            <motion.span
              className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground/50"
              style={{ fontFamily: "var(--font-body)" }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {t('swipeHint')}
            </motion.span>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

function DotIndicator({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{
            background:
              i === current
                ? "hsl(var(--primary))"
                : "hsl(var(--foreground) / 0.12)",
          }}
          animate={{
            width: i === current ? 20 : 6,
            height: 6,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />
      ))}
    </div>
  );
}

export default function SwipeableCards() {
  const { t } = useTranslation();
  const tips = useMemo(() => t('tips', { returnObjects: true }) as string[], [t]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  }, [tips.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + tips.length) % tips.length);
  }, [tips.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % tips.length);
  }, [tips.length]);

  const nextIndex = (currentIndex + 1) % tips.length;

  return (
    <div className="min-h-[100dvh] flex flex-col items-center bg-background overflow-hidden select-none">
      <LanguageSwitcher />
      {/* Header */}
      <motion.div
        className="pt-10 md:pt-14 pb-4 text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <Brain className="w-5 h-5 text-primary opacity-70" />
          <h1
            className="text-foreground"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 300,
              fontSize: "clamp(1.6rem, 5vw, 2.2rem)",
              letterSpacing: "-0.01em",
            }}
          >
            {t('header')}
          </h1>
        </div>
        <p
          className="text-muted-foreground text-sm tracking-[0.12em] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {t('subHeader')}
        </p>
      </motion.div>

      {/* Card stack */}
      <div className="relative w-full flex-1 flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          <Card
            key={`next-${nextIndex}`}
            tip={tips[nextIndex]}
            isTop={false}
            onSwipe={() => { }}
            tipNumber={nextIndex + 1}
          />
          <Card
            key={`current-${currentIndex}`}
            tip={tips[currentIndex]}
            isTop={true}
            onSwipe={handleSwipe}
            tipNumber={currentIndex + 1}
          />
        </AnimatePresence>
      </div>

      {/* Navigation footer */}
      <motion.div
        className="pb-8 md:pb-10 pt-2 flex flex-col items-center gap-5"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        {/* Dot indicators */}
        <DotIndicator total={tips.length} current={currentIndex} />

        {/* Prev / Counter / Next */}
        <div
          className="flex items-center gap-6"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-200"
            style={{
              background: "hsl(var(--foreground) / 0.04)",
              border: "1px solid hsl(var(--border))",
            }}
            aria-label={t('prevTip')}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-sm tracking-widest min-w-[60px] text-center">
            <span className="text-primary font-medium">{currentIndex + 1}</span>
            <span className="text-muted-foreground mx-1.5">/</span>
            <span className="text-muted-foreground">{tips.length}</span>
          </span>

          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-200"
            style={{
              background: "hsl(var(--foreground) / 0.04)",
              border: "1px solid hsl(var(--border))",
            }}
            aria-label={t('nextTip')}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

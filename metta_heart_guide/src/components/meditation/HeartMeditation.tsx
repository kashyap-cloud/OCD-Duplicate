// @ts-nocheck
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Heart, Volume2, VolumeX } from "lucide-react";

const stages = [
  {
    id: "self",
    label: "Yourself",
    color: "from-primary to-primary/80",
    bgColor: "bg-primary/10",
    phrase: "May I be happy",
    emoji: "💚",
  },
  {
    id: "loved",
    label: "Loved One",
    color: "from-accent to-accent/80",
    bgColor: "bg-accent/10",
    phrase: "May you be safe",
    emoji: "🧡",
  },
  {
    id: "neutral",
    label: "Someone Neutral",
    color: "from-warmth to-warmth/80",
    bgColor: "bg-warmth/10",
    phrase: "May you find peace",
    emoji: "💛",
  },
  {
    id: "all",
    label: "All Beings",
    color: "from-calm-foreground to-primary",
    bgColor: "bg-calm",
    phrase: "May all be well",
    emoji: "💜",
  },
];

const breathPhases = [
  { name: "Breathe In", duration: 5, scale: 1.35 },
  { name: "Hold", duration: 4, scale: 1.35 },
  { name: "Breathe Out", duration: 7, scale: 1 },
  { name: "Rest", duration: 3, scale: 1 },
];

const HeartMeditation = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [countdown, setCountdown] = useState(breathPhases[0].duration);
  const [cycleCount, setCycleCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const totalCycles = 2; // 2 breath cycles per stage = ~8 mins total for all 4 stages

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStage(0);
    setCurrentPhase(0);
    setCountdown(breathPhases[0].duration);
    setCycleCount(0);
    setIsComplete(false);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Move to next phase
          const nextPhase = (currentPhase + 1) % breathPhases.length;
          
          if (nextPhase === 0) {
            // Completed one breath cycle
            const nextCycleCount = cycleCount + 1;
            
            if (nextCycleCount >= totalCycles) {
              // Move to next stage
              const nextStage = currentStage + 1;
              
              if (nextStage >= stages.length) {
                // Meditation complete!
                setIsPlaying(false);
                setIsComplete(true);
                return 0;
              }
              
              setCurrentStage(nextStage);
              setCycleCount(0);
            } else {
              setCycleCount(nextCycleCount);
            }
          }
          
          setCurrentPhase(nextPhase);
          return breathPhases[(currentPhase + 1) % breathPhases.length].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, currentPhase, currentStage, cycleCount]);

  const getHeartScale = () => {
    if (!isPlaying) return 1;
    return breathPhases[currentPhase].scale;
  };

  // Natural breathing easing - slow start and end, smooth middle
  const getBreathEasing = (): [number, number, number, number] => {
    switch (currentPhase) {
      case 0: return [0.4, 0, 0.2, 1];    // Breathe In - gentle expansion
      case 1: return [0.4, 0, 0.6, 1];    // Hold - subtle settle
      case 2: return [0.2, 0, 0.4, 1];    // Breathe Out - slow release
      case 3: return [0.4, 0, 0.6, 1];    // Rest - peaceful stillness
      default: return [0.4, 0, 0.6, 1];
    }
  };

  const stage = stages[currentStage];
  const phase = breathPhases[currentPhase];

  if (showIntro) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center p-6">
        <motion.div
          className="max-w-md w-full text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-accent/20 flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart className="w-12 h-12 text-accent" fill="currentColor" />
          </motion.div>

          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Heart Kindness
          </h1>
          
          <p className="text-muted-foreground mb-8 text-lg">
            A 3-minute journey of sending love to yourself and others
          </p>

          <div className="grid grid-cols-4 gap-3 mb-8">
            {stages.map((s, i) => (
              <div key={s.id} className="text-center">
                <div className={`text-2xl mb-1`}>{s.emoji}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          <motion.button
            onClick={() => {
              setShowIntro(false);
              setIsPlaying(true);
            }}
            className="w-full py-4 px-8 bg-primary text-primary-foreground rounded-2xl font-medium text-lg shadow-soft hover:shadow-glow transition-shadow"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Begin Practice
          </motion.button>

          <p className="text-sm text-muted-foreground mt-6">
            Find a comfortable position and take a deep breath
          </p>
        </motion.div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen gradient-warmth flex items-center justify-center p-6">
        <motion.div
          className="max-w-md w-full text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            className="text-6xl mb-6"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🙏
          </motion.div>

          <h2 className="font-serif text-3xl text-foreground mb-4">
            Beautiful Practice
          </h2>

          <p className="text-muted-foreground mb-8 text-lg">
            You've sent kindness to yourself and the world. 
            Carry this warmth with you.
          </p>

          <div className="flex gap-4 justify-center">
            <motion.button
              onClick={reset}
              className="py-3 px-6 bg-primary text-primary-foreground rounded-xl font-medium flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-5 h-5" />
              Practice Again
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${stage.bgColor} flex flex-col`}>
      {/* Progress bar */}
      <div className="h-1 bg-border">
        <motion.div
          className={`h-full bg-gradient-to-r ${stage.color}`}
          initial={{ width: 0 }}
          animate={{ width: `${((currentStage * totalCycles + cycleCount) / (stages.length * totalCycles)) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Stage indicators */}
      <div className="flex justify-center gap-3 pt-6 pb-4">
        {stages.map((s, i) => (
          <motion.div
            key={s.id}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
              i === currentStage 
                ? "bg-card shadow-soft scale-110" 
                : i < currentStage 
                  ? "bg-card/50" 
                  : "bg-card/30"
            }`}
            animate={i === currentStage ? { scale: [1.1, 1.15, 1.1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className={i <= currentStage ? "" : "opacity-40"}>{s.emoji}</span>
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Who we're sending love to */}
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <span className="text-sm uppercase tracking-wider text-muted-foreground">
            Sending love to
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mt-1">
            {stage.label}
          </h2>
        </motion.div>

        {/* Animated heart */}
        <div className="relative mb-8">
          {/* Outer glow - breathes with heart */}
          <motion.div
            className={`absolute -inset-8 rounded-full bg-gradient-to-r ${stage.color} blur-3xl`}
            animate={{ 
              opacity: isPlaying ? [0.1, 0.25, 0.1] : 0.1,
              scale: getHeartScale() 
            }}
            transition={{ 
              opacity: { duration: phase.duration, ease: "easeInOut" },
              scale: { duration: phase.duration, ease: getBreathEasing() }
            }}
          />
          
          {/* Inner glow ring */}
          <motion.div
            className={`absolute -inset-4 rounded-full bg-gradient-to-r ${stage.color} blur-xl`}
            animate={{ 
              opacity: isPlaying ? [0.15, 0.3, 0.15] : 0.15,
              scale: getHeartScale() 
            }}
            transition={{ 
              opacity: { duration: phase.duration, ease: "easeInOut" },
              scale: { duration: phase.duration, ease: getBreathEasing() }
            }}
          />

          {/* Main heart container */}
          <motion.div
            className="w-52 h-52 md:w-64 md:h-64 rounded-full bg-card shadow-glow flex items-center justify-center relative z-10"
            animate={{ scale: getHeartScale() }}
            transition={{ duration: phase.duration, ease: getBreathEasing() }}
          >
            <motion.div
              className="text-7xl md:text-8xl select-none"
              animate={{ 
                scale: getHeartScale(),
                filter: isPlaying && currentPhase === 0 ? "brightness(1.1)" : "brightness(1)"
              }}
              transition={{ duration: phase.duration, ease: getBreathEasing() }}
            >
              {stage.emoji}
            </motion.div>
          </motion.div>
        </div>

        {/* Breath instruction */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPhase}-${currentStage}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mb-6"
          >
            <div className="text-3xl md:text-4xl font-light text-foreground mb-2">
              {phase.name}
            </div>
            <div className="text-5xl md:text-6xl font-serif text-primary">
              {countdown}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Loving phrase */}
        <motion.p
          key={stage.phrase}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg md:text-xl text-muted-foreground italic text-center max-w-xs"
        >
          "{stage.phrase}"
        </motion.p>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 pb-8">
        <motion.button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-14 h-14 rounded-full bg-card shadow-soft flex items-center justify-center text-foreground hover:shadow-glow transition-shadow"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-0.5" />
          )}
        </motion.button>

        <motion.button
          onClick={reset}
          className="w-14 h-14 rounded-full bg-card shadow-soft flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-glow transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Cycle indicator */}
      <div className="text-center pb-6">
        <div className="flex justify-center gap-1.5 mb-2">
          {Array.from({ length: totalCycles }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i < cycleCount ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>
        <span className="text-xs text-muted-foreground">
          Breath {cycleCount + 1} of {totalCycles}
        </span>
      </div>
    </div>
  );
};

export default HeartMeditation;

import React, { useState, useCallback } from "react";
import ProgressBar from "@/components/ProgressBar";
import Screen1Welcome from "@/components/screens/Screen1Welcome";
import Screen2Defusion from "@/components/screens/Screen2Defusion";
import Screen3Tool from "@/components/screens/Screen3Tool";
import Screen4Practice from "@/components/screens/Screen4Practice";
import Screen5Reflection from "@/components/screens/Screen5Reflection";
import HistoryScreen, { type SessionEntry } from "@/components/screens/HistoryScreen";
import { supabase } from "@/integrations/supabase/client";

type View = "exercise" | "history";

const TOTAL_SCREENS = 5;

const DefusionExercise: React.FC = () => {
  const [view, setView] = useState<View>("exercise");
  const [screen, setScreen] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [guidedRewrite, setGuidedRewrite] = useState("");
  const [ownThought, setOwnThought] = useState("");
  const [ownRewrite, setOwnRewrite] = useState("");
  const [feeling, setFeeling] = useState("");
  const [sessions, setSessions] = useState<SessionEntry[]>([]);

  const startSession = useCallback(async () => {
    try {
      const { data } = await (supabase as any)
        .from("activity_sessions")
        .insert({ activity: "defusion_exercise", screens_viewed: 1 })
        .select("session_id")
        .single();
      if (data) setSessionId(data.session_id);
    } catch { /* continue without DB */ }
  }, []);

  const updateScreensViewed = useCallback(async (s: number) => {
    if (!sessionId) return;
    try {
      await (supabase as any).from("activity_sessions").update({ screens_viewed: s + 1 }).eq("session_id", sessionId);
    } catch {}
  }, [sessionId]);

  const saveResponses = useCallback(async () => {
    if (!sessionId) return;
    try {
      const rows: any[] = [];
      if (guidedRewrite) rows.push({ session_id: sessionId, part: "guided", original_thought: "I am a bad person for having these thoughts.", defused_thought: guidedRewrite });
      if (ownThought || ownRewrite) rows.push({ session_id: sessionId, part: "own", original_thought: ownThought || null, defused_thought: ownRewrite || null });
      if (rows.length) await (supabase as any).from("defusion_responses").insert(rows);
    } catch {}
  }, [sessionId, guidedRewrite, ownThought, ownRewrite]);

  const saveReflection = useCallback(async (f: string) => {
    if (!sessionId || !f) return;
    try {
      await (supabase as any).from("reflections").insert({ session_id: sessionId, feeling_after: f });
      await (supabase as any).from("activity_sessions").update({ completed: true, completed_at: new Date().toISOString() }).eq("session_id", sessionId);
    } catch {}
  }, [sessionId]);

  const loadHistory = useCallback(async () => {
    try {
      const { data: sessionsData } = await (supabase as any)
        .from("activity_sessions")
        .select("session_id, started_at, completed")
        .eq("activity", "defusion_exercise")
        .order("started_at", { ascending: false });

      if (!sessionsData) { setSessions([]); return; }

      const entries: SessionEntry[] = [];
      for (const s of sessionsData as any[]) {
        const { data: responses } = await (supabase as any)
          .from("defusion_responses")
          .select("part, original_thought, defused_thought")
          .eq("session_id", s.session_id);
        const { data: refs } = await (supabase as any)
          .from("reflections")
          .select("feeling_after")
          .eq("session_id", s.session_id)
          .limit(1);

        const guided = (responses as any[])?.find((r: any) => r.part === "guided");
        const own = (responses as any[])?.find((r: any) => r.part === "own");

        entries.push({
          id: s.session_id,
          date: new Date(s.started_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          completed: s.completed ?? false,
          guidedThought: guided?.original_thought ?? undefined,
          guidedDefused: guided?.defused_thought ?? undefined,
          ownThought: own?.original_thought ?? undefined,
          ownDefused: own?.defused_thought ?? undefined,
          feeling: refs?.[0]?.feeling_after ?? undefined,
        });
      }
      setSessions(entries);
    } catch {
      setSessions([]);
    }
  }, []);

  const goNext = useCallback(async () => {
    if (screen === 0) await startSession();
    if (screen === 3) await saveResponses();
    const next = Math.min(screen + 1, TOTAL_SCREENS - 1);
    await updateScreensViewed(next);
    setScreen(next);
  }, [screen, startSession, saveResponses, updateScreensViewed]);

  const handleFeelingChange = useCallback(async (f: string) => {
    setFeeling(f);
    await saveReflection(f);
  }, [saveReflection]);

  const resetExercise = useCallback(() => {
    setScreen(0);
    setSessionId(null);
    setGuidedRewrite("");
    setOwnThought("");
    setOwnRewrite("");
    setFeeling("");
  }, []);

  const openHistory = useCallback(async () => {
    await loadHistory();
    setView("history");
  }, [loadHistory]);

  const renderScreen = () => {
    switch (screen) {
      case 0: return <Screen1Welcome onNext={goNext} onBack={() => window.history.back()} onHistory={openHistory} />;
      case 1: return <Screen2Defusion onNext={goNext} />;
      case 2: return <Screen3Tool onNext={goNext} />;
      case 3: return (
        <Screen4Practice
          guidedRewrite={guidedRewrite} ownThought={ownThought} ownRewrite={ownRewrite}
          onGuidedChange={setGuidedRewrite} onOwnThoughtChange={setOwnThought} onOwnRewriteChange={setOwnRewrite}
          onNext={goNext}
        />
      );
      case 4: return (
        <Screen5Reflection
          feeling={feeling}
          onFeelingChange={handleFeelingChange}
          onPracticeAgain={() => { resetExercise(); setScreen(0); }}
          onReturnHome={openHistory}
        />
      );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-outer flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] min-h-[700px] bg-background rounded-[28px] shadow-lg border border-border flex flex-col p-5">
        {view === "history" ? (
          <HistoryScreen
            sessions={sessions}
            onStartNew={() => { resetExercise(); setView("exercise"); }}
            onBack={() => setView("exercise")}
          />
        ) : (
          <>
            <ProgressBar current={screen} total={TOTAL_SCREENS} />
            <div className="flex-1 flex flex-col">{renderScreen()}</div>
          </>
        )}
      </div>
    </div>
  );
};

export default DefusionExercise;

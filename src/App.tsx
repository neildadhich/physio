import { useEffect, useRef, useState } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { ProgressMilestones } from "./components/ProgressMilestones";
import { WorkoutView } from "./components/WorkoutView";
import { BottomNavigation, type ActiveTab } from "./components/BottomNavigation";
import { AccountabilityPartner } from "./components/AccountabilityPartner";
import { AICompanion } from "./components/AICompanion";
import { milestones, todayWorkouts, getCurrentProgress, FeelingData } from "./data/mockData";
import { Calendar, TrendingUp, Activity, Play, ChevronRight, Settings } from "lucide-react";
import { ScheduleReminder } from "./components/ScheduleReminder";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [showWorkout, setShowWorkout] = useState(false);
  const [overallProgress, setOverallProgress] = useState(getCurrentProgress());
  const [accountabilityPartners, setAccountabilityPartners] = useState<string[]>([]);
  const [isAddingPartner, setIsAddingPartner] = useState(false);
  const [showPartnerConfirmation, setShowPartnerConfirmation] = useState(false);
  const [lastAddedPartner, setLastAddedPartner] = useState<string | null>(null);
  const confirmationTimeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (confirmationTimeoutRef.current) {
        window.clearTimeout(confirmationTimeoutRef.current);
      }
    };
  }, []);

  const handleUpdateProgress = (feelingData: FeelingData) => {
    // Simulate progress update based on feeling data
    // In a real app, this would use AI to analyze the feeling and update progress
    const newProgress = Math.min(overallProgress + 2, 100);
    setOverallProgress(newProgress);
  };

  const handleAIProgressBoost = (boost: number) => {
    setOverallProgress((prev) => Math.min(100, prev + boost));
  };

  const handleAddPartner = (email: string) => {
    return new Promise<void>((resolve) => {
      setIsAddingPartner(true);

      window.setTimeout(() => {
        setAccountabilityPartners((prev) => {
          if (prev.includes(email)) {
            return prev;
          }
          return [...prev, email];
        });
        setLastAddedPartner(email);
        setShowPartnerConfirmation(true);
        setIsAddingPartner(false);

        if (confirmationTimeoutRef.current) {
          window.clearTimeout(confirmationTimeoutRef.current);
        }

        confirmationTimeoutRef.current = window.setTimeout(() => {
          setShowPartnerConfirmation(false);
          setLastAddedPartner(null);
          confirmationTimeoutRef.current = undefined;
        }, 3000);

        resolve();
      }, 900);
    });
  };

  const handleRemovePartner = (email: string) => {
    setAccountabilityPartners((prev) => prev.filter((partner) => partner !== email));
  };

  const handleClosePartnerConfirmation = () => {
    if (confirmationTimeoutRef.current) {
      window.clearTimeout(confirmationTimeoutRef.current);
      confirmationTimeoutRef.current = undefined;
    }
    setShowPartnerConfirmation(false);
    setLastAddedPartner(null);
  };

  // Show workout view when in workout mode
  if (showWorkout) {
    return (
      <WorkoutView
        exercises={todayWorkouts}
        onBack={() => setShowWorkout(false)}
        onUpdateProgress={handleUpdateProgress}
      />
    );
  }
  return (
    <div className="relative flex min-h-screen w-full justify-center px-4 py-6 sm:py-10">
      <div className="app-shell flex w-full max-w-md flex-col overflow-hidden border border-white/60 bg-white/80 backdrop-blur-xl">
        {/* Progress Bar - Fixed at top */}
        {activeTab === "home" && (
          <ProgressMilestones milestones={milestones} overallProgress={overallProgress} />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto pb-20">
          {activeTab === "home" && (
            <>
              {/* Header Section */}
              <div className="rounded-b-3xl bg-gradient-to-br from-[#4E7BFF] via-[#6D63FF] to-[#8A53FF] px-6 pt-6 pb-8 text-white shadow-[0_20px_30px_-18px_rgba(78,123,255,0.75)]">
                <h1 className="text-[32px] font-bold leading-snug tracking-tight">Today's Session</h1>
                <p className="mt-1 text-sm text-white/75">Dialed-in moves to keep your knee progressing.</p>

                {/* Today's Workout Card */}
                <Card className="relative overflow-hidden rounded-3xl border border-white/35 bg-white/12 p-6 shadow-none backdrop-blur-xl">
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -top-16 left-6 h-40 w-40 rounded-full bg-white/25 blur-3xl" />
                    <div className="absolute -bottom-20 right-8 h-44 w-44 rounded-full bg-[#FFC9EC]/30 blur-3xl" />
                  </div>
                  <div className="relative flex items-start gap-4">
                    <div className="flex-1 space-y-3 text-slate-900">
                      <div>
                        <h2 className="text-[28px] font-bold leading-[34px]">
                          Knee Recovery
                        </h2>
                        <ul className="mt-2 flex flex-wrap gap-3 text-sm text-slate-700">
                          <li className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1">
                            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                            Focus: Stability
                          </li>
                          <li className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1">
                            <span className="inline-block h-2 w-2 rounded-full bg-blue-400" />
                            Equipment: Mini band
                          </li>
                          <li className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1">
                            <span className="inline-block h-2 w-2 rounded-full bg-indigo-400" />
                            4 drills · 15 min
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setShowWorkout(true)}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white/80 px-5 py-3 text-base font-semibold text-blue-600 transition hover:bg-white"
                    size="lg"
                  >
                    <Play className="h-5 w-5" />
                    <span>Start Workout</span>
                  </Button>
                </Card>
              </div>

            <div className="px-6 py-6">
              <AICompanion onProgressBoost={handleAIProgressBoost} />
            </div>

            {/* Exercise Preview */}
            <div className="px-6 py-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-900 tracking-tight">Today's Exercises</h3>
              <div className="space-y-3">
                {todayWorkouts.map((exercise, index) => (
                  <Card
                    key={exercise.id}
                    className={`group relative flex items-center gap-4 rounded-3xl border border-slate-200/70 px-5 py-4 transition ${
                      index === 0 ? "bg-blue-50" : "bg-white"
                    }`}
                  >
                    <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-2xl">
                      <ImageWithFallback
                        src={exercise.thumbnailUrl}
                        alt={exercise.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="truncate text-sm font-semibold text-slate-900">{exercise.name}</p>
                      <p className="text-xs text-slate-500">
                        {exercise.sets} sets · {exercise.reps} · {exercise.duration}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        Focus: {exercise.focus} · Equipment: {exercise.equipment}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition hover:border-blue-300 hover:text-blue-500"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </Card>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="px-6 pb-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-900 tracking-tight">Your Progress</h3>
              <div className="grid grid-cols-2 gap-4">
                <Card className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4 shadow-sm shadow-blue-500/5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <p className="mb-1 text-xs uppercase tracking-wide text-blue-500/80">Current Week</p>
                  <p className="text-lg font-semibold text-slate-900">4 of 12</p>
                </Card>

                <Card className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-green-50 to-white p-4 shadow-sm shadow-emerald-500/5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-white">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <p className="mb-1 text-xs uppercase tracking-wide text-emerald-600/80">Improvement</p>
                  <p className="text-lg font-semibold text-slate-900">+35%</p>
                </Card>

                <Card className="rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-4 shadow-sm shadow-purple-500/5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500 text-white">
                    <Activity className="h-5 w-5" />
                  </div>
                  <p className="mb-1 text-xs uppercase tracking-wide text-purple-600/80">Sessions</p>
                  <p className="text-lg font-semibold text-slate-900">23 / 84</p>
                </Card>

                <Card className="rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-4 shadow-sm shadow-orange-500/5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
                    <Play className="h-5 w-5" />
                  </div>
                  <p className="mb-1 text-xs uppercase tracking-wide text-orange-600/80">This Week</p>
                  <p className="text-lg font-semibold text-slate-900">3 / 5</p>
                </Card>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="px-6 pb-8">
              <h3 className="mb-4 text-lg font-semibold text-slate-900 tracking-tight">This Week</h3>
              <Card className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-sm">
                <div className="grid grid-cols-7 gap-2">
                  {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                    <div key={index} className="text-center">
                      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">{day}</p>
                      <div
                        className={`flex h-10 items-center justify-center rounded-lg border ${
                          index < 3
                            ? "border-green-400 bg-green-500 text-white shadow-inner shadow-green-500/30"
                            : index === 3
                            ? "border-blue-400 bg-blue-500 text-white shadow-inner shadow-blue-500/30"
                            : "border-slate-200 bg-slate-100 text-slate-400"
                        }`}
                      >
                        {index < 3 && <Activity className="h-4 w-4" />}
                        {index === 3 && <Play className="h-4 w-4" />}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </>
        )}

        {activeTab === "accountability" && (
          <AccountabilityPartner
            partners={accountabilityPartners}
            onAddPartner={handleAddPartner}
            onRemovePartner={handleRemovePartner}
            isAdding={isAddingPartner}
            showConfirmation={showPartnerConfirmation}
            confirmationEmail={lastAddedPartner}
            onCloseConfirmation={handleClosePartnerConfirmation}
            onBack={() => setActiveTab("home")}
          />
        )}

        {activeTab === "settings" && <SettingsComingSoon />}

          {activeTab === "schedule" && <ScheduleReminder />}
        </main>

        {/* Bottom Navigation */}
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}

function SettingsComingSoon() {
  return (
    <div className="px-6 pt-6 pb-16 space-y-6">
      <Card className="border-none bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-sm">
        <div className="space-y-3 p-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
            Coming soon
          </p>
          <h2 className="text-2xl font-semibold leading-snug">
            Personalise your recovery experience
          </h2>
          <p className="text-sm text-white/80">
            We’re building a settings hub so you can fine-tune reminders, adjust notifications, and tailor your plan.
          </p>
        </div>
      </Card>

      <Card className="flex flex-col gap-5 border border-slate-200 p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">What you’ll be able to control</h3>
            <p className="text-sm text-slate-500">
              These options are on the roadmap and will roll out in the next iterations.
            </p>
          </div>
        </div>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
            Customize reminder cadence and quiet hours
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
            Swap in or out exercises that match your routine
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
            Share summaries with your physiotherapy team securely
          </li>
        </ul>
      </Card>
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { ProgressMilestones } from "./components/ProgressMilestones";
import { WorkoutView } from "./components/WorkoutView";
import { BottomNavigation } from "./components/BottomNavigation";
import { AccountabilityPartner } from "./components/AccountabilityPartner";
import { AICompanion } from "./components/AICompanion";
import { milestones, todayWorkouts, getCurrentProgress, FeelingData } from "./data/mockData";
import { Calendar, Activity, TrendingUp, Play, ChevronRight, Settings } from "lucide-react";
import { ScheduleReminder } from "./components/ScheduleReminder";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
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
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      {/* Progress Bar - Fixed at top */}
      {activeTab === "home" && (
        <ProgressMilestones milestones={milestones} overallProgress={overallProgress} />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">
        {activeTab === "home" && (
          <>
            {/* Header Section */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white px-6 pt-6 pb-8 rounded-b-3xl">
              <div className="mb-6">
                <h1 className="text-white text-2xl font-bold">Welcome back!</h1>
              </div>

              {/* Today's Workout Card */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-white text-lg mb-1">Today's Session</p>
                    <h2 className="text-white text-base">Knee Recovery</h2>
                    <p className="text-blue-100 text-sm mt-2">4 exercises • 15 minutes</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                </div>

                <Button
                  onClick={() => setShowWorkout(true)}
                  className="w-full bg-white text-blue-600 hover:bg-blue-50"
                  size="lg"
                >
                  Start Workout
                </Button>
              </Card>
            </div>

            <div className="px-6 py-6">
              <AICompanion onProgressBoost={handleAIProgressBoost} />
            </div>

            {/* Exercise Preview */}
            <div className="px-6 py-6">
              <h3 className="mb-4">Today's Exercises</h3>
              <div className="space-y-3">
                {todayWorkouts.map((exercise) => (
                  <Card key={exercise.id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <img 
                          src={exercise.thumbnailUrl} 
                          alt={exercise.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{exercise.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{exercise.focus}</p>
                        <p className="text-xs text-gray-500 mt-0.5">Equipment: {exercise.equipment}</p>
                        <p className="text-xs text-gray-600 mt-1">{exercise.sets} sets × {exercise.reps}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="px-6 pb-6">
              <h3 className="mb-4">Your Progress</h3>
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 border-2 border-blue-200 bg-blue-50">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Current Week</p>
                  <p className="text-lg">4 of 12</p>
                </Card>

                <Card className="p-4 border-2 border-green-200 bg-green-50">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-3">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Improvement</p>
                  <p className="text-lg">+35%</p>
                </Card>

                <Card className="p-4 border-2 border-purple-200 bg-purple-50">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-3">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Sessions</p>
                  <p className="text-lg">23 / 84</p>
                </Card>

                <Card className="p-4 border-2 border-orange-200 bg-orange-50">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mb-3">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-600 mb-1">This Week</p>
                  <p className="text-lg">3 / 5</p>
                </Card>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="px-6 pb-8">
              <h3 className="mb-4">This Week</h3>
              <Card className="p-4">
                <div className="grid grid-cols-7 gap-2">
                  {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                    <div key={index} className="text-center">
                      <p className="text-xs text-gray-600 mb-2">{day}</p>
                      <div
                        className={`h-10 rounded-lg ${
                          index < 3
                            ? "bg-green-500"
                            : index === 3
                            ? "bg-blue-500"
                            : "bg-gray-200"
                        } flex items-center justify-center`}
                      >
                        {index < 3 && <Activity className="w-4 h-4 text-white" />}
                        {index === 3 && <Play className="w-4 h-4 text-white" />}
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

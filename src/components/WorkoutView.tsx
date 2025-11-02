import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Check, Play, ChevronLeft } from "lucide-react";
import { Exercise, FeelingData, getExerciseFeelingData } from "../data/mockData";
import { AISummary } from "./AISummary";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface WorkoutViewProps {
  exercises: Exercise[];
  onBack: () => void;
  onUpdateProgress: (feelingData: FeelingData) => void;
}

export function WorkoutView({ exercises, onBack, onUpdateProgress }: WorkoutViewProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const currentExercise = exercises[currentExerciseIndex];
  const progressPercentage = (new Set(completedExercises).size / exercises.length) * 100;

  const handleCompleteExercise = () => {
    // Show AI summary after completing exercise
    setShowSummary(true);
  };

  const handleSummaryUpdate = (data: FeelingData) => {
    onUpdateProgress(data);
  };

  const handleSummaryContinue = () => {
    setShowSummary(false);

    const isLastExercise = currentExerciseIndex >= exercises.length - 1;

    // Mark exercise as completed (no duplicates)
    setCompletedExercises((prev) =>
      prev.includes(currentExercise.id) ? prev : [...prev, currentExercise.id]
    );

    if (isLastExercise) {
      onBack();
      return;
    }

    setCurrentExerciseIndex((index) => Math.min(exercises.length - 1, index + 1));
    setIsVideoPlaying(false);
  };

  return (
    <div className="relative flex min-h-screen w-full justify-center px-4 py-6 sm:py-10">
      <div className="app-shell flex w-full max-w-md flex-col overflow-hidden border border-white/60 bg-white/85 backdrop-blur-xl">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/95 backdrop-blur">
          <div className="px-4 py-4">
            <div className="mb-3 flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="-ml-2 gap-1 rounded-full px-3 py-2 text-slate-600 hover:bg-slate-100"
              >
                <ChevronLeft className="h-5 w-5" />
                Back
              </Button>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-500">
                  Exercise {currentExerciseIndex + 1} of {exercises.length}
                </p>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-2 rounded-full" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Video Area */}
          <div className="relative mx-auto aspect-[9/16] w-full max-h-[70vh] max-w-[449px] overflow-hidden rounded-3xl border border-slate-200/60 bg-slate-900 shadow-2xl shadow-slate-900/20">
            <ImageWithFallback
              src={currentExercise.thumbnailUrl}
              alt={currentExercise.name}
              className="h-full w-full object-cover"
            />
            {!isVideoPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-sm">
                <Button
                  size="lg"
                  onClick={() => setIsVideoPlaying(true)}
                  className="h-20 w-20 rounded-full bg-white/90 text-blue-600 shadow-lg shadow-blue-500/20 transition hover:bg-white"
                >
                  <Play className="h-8 w-8" />
                </Button>
              </div>
            )}
            {isVideoPlaying && (
              <div className="absolute bottom-4 left-4 rounded-full bg-green-500/90 px-3 py-1 text-sm font-medium text-white shadow-lg shadow-green-500/30">
                Playing
              </div>
            )}
          </div>

        {/* Exercise Info */}
        <div className="bg-white/95 px-6 pb-6 pt-8">
          <h2 className="mb-3 text-2xl font-semibold text-slate-900">{currentExercise.name}</h2>
          <div className="mb-4 flex gap-6 text-sm text-slate-600">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Duration</p>
              <p className="text-sm font-medium text-slate-800">{currentExercise.duration}</p>
            </div>
            <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Sets</p>
                <p className="text-sm font-medium text-slate-800">{currentExercise.sets}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Reps</p>
              <p className="text-sm font-medium text-slate-800">{currentExercise.reps}</p>
            </div>
          </div>
          <div className="mb-6 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">Focus: {currentExercise.focus}</span>
            <span className="rounded-full bg-slate-100 px-3 py-1">Equipment: {currentExercise.equipment}</span>
          </div>

            <Button
              onClick={handleCompleteExercise}
              className="w-full gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25 transition hover:shadow-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60"
              size="lg"
              disabled={!isVideoPlaying}
            >
              <Check className="h-4 w-4" />
              Complete Exercise
            </Button>
          </div>

          {/* Exercise List */}
          <div className="px-6 pb-8">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 tracking-tight">Remaining Exercises</h3>
            <div className="space-y-3">
              {exercises.map((exercise, index) => {
                const isCompleted = completedExercises.includes(exercise.id);
                const isActive = currentExerciseIndex === index;

                return (
                  <div
                    key={exercise.id}
                    className={`rounded-2xl border px-4 py-3 transition-all ${
                      isCompleted
                        ? "border-green-300 bg-green-50/80 shadow-sm shadow-green-500/10"
                        : isActive
                        ? "border-blue-300 bg-blue-50/80 shadow-sm shadow-blue-500/10"
                        : "border-slate-200/80 bg-white/95 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{exercise.name}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {exercise.sets} sets × {exercise.reps}
                        </p>
                      </div>
                      {isCompleted && (
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                          <Check className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {showSummary && (
          <AISummary
            exerciseName={currentExercise.name}
            feelingData={getExerciseFeelingData(currentExercise.name)}
            onUpdateFeeling={handleSummaryUpdate}
            onContinue={handleSummaryContinue}
          />
        )}
      </div>
    </div>
  );
}

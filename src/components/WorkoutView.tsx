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
  const progressPercentage = (completedExercises.length / exercises.length) * 100;

  const handleCompleteExercise = () => {
    // Show AI summary after completing exercise
    setShowSummary(true);
  };

  const handleSummaryUpdate = (data: FeelingData) => {
    onUpdateProgress(data);
  };

  const handleSummaryContinue = () => {
    setShowSummary(false);
    
    // Mark exercise as completed
    const newCompleted = [...completedExercises, currentExercise.id];
    setCompletedExercises(newCompleted);

    // Move to next exercise or go back to home
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setIsVideoPlaying(false);
    } else {
      // All exercises completed, go back to home
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="gap-1 -ml-2">
              <ChevronLeft className="w-5 h-5" />
              Back
            </Button>
            <div className="flex-1">
              <p className="text-sm">
                Exercise {currentExerciseIndex + 1} of {exercises.length}
              </p>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Video Area */}
        <div className="relative aspect-[9/16] bg-gray-900 max-h-[70vh] w-full max-w-[449px] mx-auto">
          <ImageWithFallback
            src={currentExercise.thumbnailUrl}
            alt={currentExercise.name}
            className="w-full h-full object-cover"
          />
          {!isVideoPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <Button
                size="lg"
                onClick={() => setIsVideoPlaying(true)}
                className="w-20 h-20 rounded-full"
              >
                <Play className="w-8 h-8" />
              </Button>
            </div>
          )}
          {isVideoPlaying && (
            <div className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
              Playing
            </div>
          )}
        </div>

        {/* Exercise Info */}
        <div className="p-6 bg-white">
          <h2 className="mb-3">{currentExercise.name}</h2>
          <div className="flex gap-6 mb-6">
            <div>
              <p className="text-xs text-gray-500">Duration</p>
              <p className="text-sm">{currentExercise.duration}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Sets</p>
              <p className="text-sm">{currentExercise.sets}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Reps</p>
              <p className="text-sm">{currentExercise.reps}</p>
            </div>
          </div>
          <Button
            onClick={handleCompleteExercise}
            className="w-full gap-2"
            size="lg"
            disabled={!isVideoPlaying}
          >
            <Check className="w-4 h-4" />
            Complete Exercise
          </Button>
        </div>

        {/* Exercise List */}
        <div className="px-6 pb-6">
          <h3 className="mb-4">Remaining Exercises</h3>
          <div className="space-y-3">
            {exercises.map((exercise, index) => (
              <div
                key={exercise.id}
                className={`p-3 rounded-lg border-2 transition-all ${
                  completedExercises.includes(exercise.id)
                    ? "border-green-500 bg-green-50"
                    : currentExerciseIndex === index
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm">{exercise.name}</p>
                    <p className="text-xs text-gray-600 mt-1">
                      {exercise.sets} sets × {exercise.reps}
                    </p>
                  </div>
                  {completedExercises.includes(exercise.id) && (
                    <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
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
  );
}

export interface Milestone {
  id: number;
  title: string;
  description: string;
  progress: number; // 0-100
}

export interface Exercise {
  id: number;
  name: string;
  duration: string;
  sets: number;
  reps: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export interface FeelingData {
  current: string;
  threeWeeksProjection: string;
  twoWeeksAgo: string;
}

export const milestones: Milestone[] = [
  {
    id: 1,
    title: "Pain Relief",
    description: "Knee pain has gone down so you no longer feel acute pain",
    progress: 100,
  },
  {
    id: 2,
    title: "Improved Mobility",
    description: "You can walk up stairs without discomfort",
    progress: 75,
  },
  {
    id: 3,
    title: "Return to Activity",
    description: "You can jog for 10 minutes without pain",
    progress: 40,
  },
  {
    id: 4,
    title: "Full Recovery",
    description: "Complete range of motion and strength restored",
    progress: 15,
  },
];

export const todayWorkouts: Exercise[] = [
  {
    id: 1,
    name: "Quad Stretch",
    duration: "2 min",
    sets: 3,
    reps: "30 sec hold",
    videoUrl: "https://example.com/quad-stretch",
    thumbnailUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
  },
  {
    id: 2,
    name: "Hamstring Curls",
    duration: "3 min",
    sets: 3,
    reps: "12 reps",
    videoUrl: "https://example.com/hamstring-curls",
    thumbnailUrl: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=80",
  },
  {
    id: 3,
    name: "Knee Extensions",
    duration: "3 min",
    sets: 3,
    reps: "15 reps",
    videoUrl: "https://example.com/knee-extensions",
    thumbnailUrl: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80",
  },
  {
    id: 4,
    name: "Calf Raises",
    duration: "2 min",
    sets: 3,
    reps: "20 reps",
    videoUrl: "https://example.com/calf-raises",
    thumbnailUrl: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=800&q=80",
  },
];

export const initialFeelingData: FeelingData = {
  current: "You're experiencing mild discomfort during certain movements, but the sharp pain has significantly reduced. Your knee feels more stable during daily activities.",
  threeWeeksProjection: "With consistent progress, you'll likely be able to perform light jogging and recreational activities without significant discomfort. Your strength will have increased by approximately 30%.",
  twoWeeksAgo: "You were experiencing moderate to severe pain during basic movements like climbing stairs. The knee felt unstable and swollen, particularly in the mornings.",
};

// Generate exercise-specific feeling data
export const getExerciseFeelingData = (exerciseName: string): FeelingData => {
  const exerciseFeelings: Record<string, FeelingData> = {
    "Quad Stretch": {
      twoWeeksAgo: "The quad stretch was very uncomfortable with significant tightness and limited range of motion. You could barely hold the position for 10 seconds without sharp pain.",
      current: "You can now hold the stretch for the full 30 seconds with only mild discomfort. The flexibility in your quadriceps has noticeably improved.",
      threeWeeksProjection: "You'll be able to perform the quad stretch with no pain and potentially increase the hold time. Your overall leg flexibility will improve significantly.",
    },
    "Hamstring Curls": {
      twoWeeksAgo: "Hamstring curls caused sharp pain in your knee during the flexion movement. You could only manage 5-6 reps with minimal weight.",
      current: "You're completing full sets of 12 reps with improved control. There's still some mild strain but the movement feels much smoother and more controlled.",
      threeWeeksProjection: "You'll likely be able to increase resistance and perform the exercise with full confidence. The hamstring strength will support better knee stability.",
    },
    "Knee Extensions": {
      twoWeeksAgo: "Knee extensions triggered moderate pain at full extension. The weakness was evident and you struggled to maintain proper form throughout the set.",
      current: "You're now able to complete 15 reps with better form. The quadriceps engagement feels stronger and the pain at extension has reduced to a mild discomfort.",
      threeWeeksProjection: "Full extension will become pain-free with increased strength. You'll be ready to progress to more challenging variations of this exercise.",
    },
    "Calf Raises": {
      twoWeeksAgo: "Calf raises put uncomfortable pressure on your knee joint. You could only manage 10-12 reps before needing to stop due to knee instability.",
      current: "You're completing all 20 reps with good balance. The knee feels more stable during the movement and you're able to focus on the calf muscle engagement.",
      threeWeeksProjection: "You'll be able to perform single-leg calf raises with confidence. This will further improve your overall leg strength and balance.",
    },
  };

  return exerciseFeelings[exerciseName] || initialFeelingData;
};

export const getCurrentProgress = (): number => {
  const completedMilestones = milestones.filter(m => m.progress === 100).length;
  const totalProgress = milestones.reduce((sum, m) => sum + m.progress, 0);
  return Math.round(totalProgress / milestones.length);
};

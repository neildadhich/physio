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
  focus: string;
  equipment: string;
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
    name: "Quad Sets",
    duration: "2 min",
    sets: 3,
    reps: "10 sec hold, 10 reps",
    videoUrl: "https://example.com/quad-sets",
    thumbnailUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
    focus: "Activating quadriceps muscles isometrically to rebuild strength without stressing the joint",
    equipment: "None",
  },
  {
    id: 2,
    name: "Straight Leg Raises",
    duration: "3 min",
    sets: 3,
    reps: "12 reps",
    videoUrl: "https://example.com/straight-leg-raises",
    thumbnailUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    focus: "Strengthening quadriceps and hip flexors while maintaining knee stability",
    equipment: "None",
  },
  {
    id: 3,
    name: "Heel Slides",
    duration: "3 min",
    sets: 3,
    reps: "15 reps",
    videoUrl: "https://example.com/heel-slides",
    thumbnailUrl: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80",
    focus: "Improving knee flexion range of motion and reducing stiffness",
    equipment: "None",
  },
  {
    id: 4,
    name: "Terminal Knee Extensions",
    duration: "2 min",
    sets: 3,
    reps: "20 reps",
    videoUrl: "https://example.com/terminal-knee-extensions",
    thumbnailUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    focus: "Isolating end-range quadriceps activation to improve knee extension strength",
    equipment: "Resistance band",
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
    "Quad Sets": {
      twoWeeksAgo: "Activating your quadriceps was very difficult and painful. You could barely feel the muscle contract, and even attempting the exercise caused sharp pain in your knee.",
      current: "You're now able to clearly feel your quadriceps contracting during the hold. The isometric contraction feels stronger and more controlled, with minimal discomfort.",
      threeWeeksProjection: "Your quadriceps activation will become automatic and strong. This foundational exercise will support all your other knee recovery progress.",
    },
    "Straight Leg Raises": {
      twoWeeksAgo: "Lifting your leg straight was nearly impossible due to weakness and pain. You could only raise it a few inches before needing to stop.",
      current: "You're completing full sets with improved control and range of motion. The quadriceps engagement is stronger, and you can lift your leg higher with better stability.",
      threeWeeksProjection: "You'll be able to perform straight leg raises with full range and potentially add ankle weights. Your quadriceps strength will significantly improve.",
    },
    "Heel Slides": {
      twoWeeksAgo: "Bending your knee was extremely painful and limited. You could only slide your heel a few inches before sharp pain prevented further movement.",
      current: "Your knee flexion has noticeably improved. You can slide your heel much closer to your body with less discomfort, and the movement feels smoother.",
      threeWeeksProjection: "You'll achieve full knee flexion range of motion. Bending your knee will become pain-free and feel natural in all daily activities.",
    },
    "Terminal Knee Extensions": {
      twoWeeksAgo: "The end-range extension was very weak and painful. You struggled to fully straighten your knee, especially against resistance.",
      current: "You're completing the full range of motion with better quadriceps control. The end-range strength is improving, and you can feel the muscles working more effectively.",
      threeWeeksProjection: "Full knee extension will become strong and pain-free. You'll be able to increase resistance and this will translate to better walking and standing stability.",
    },
  };

  return exerciseFeelings[exerciseName] || initialFeelingData;
};

export const getCurrentProgress = (): number => {
  const completedMilestones = milestones.filter(m => m.progress === 100).length;
  const totalProgress = milestones.reduce((sum, m) => sum + m.progress, 0);
  return Math.round(totalProgress / milestones.length);
};

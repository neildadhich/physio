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
    name: "Heel Slides",
    duration: "3 min",
    sets: 3,
    reps: "10 slow reps",
    videoUrl: "https://example.com/heel-slides",
    thumbnailUrl: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=80",
    focus: "Mobility",
    equipment: "Slider or towel",
  },
  {
    id: 2,
    name: "Quad Sets",
    duration: "2 min",
    sets: 3,
    reps: "12 squeezes",
    videoUrl: "https://example.com/quad-sets",
    thumbnailUrl: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=800&q=80",
    focus: "Activation",
    equipment: "No equipment",
  },
  {
    id: 3,
    name: "Straight Leg Raises",
    duration: "3 min",
    sets: 3,
    reps: "12 lifts",
    videoUrl: "https://example.com/straight-leg-raises",
    thumbnailUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    focus: "Strength",
    equipment: "Light ankle weight",
  },
  {
    id: 4,
    name: "Hamstring Stretch",
    duration: "3 min",
    sets: 3,
    reps: "30 sec hold",
    videoUrl: "https://example.com/hamstring-stretch",
    thumbnailUrl: "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?w=800&q=80",
    focus: "Flexibility",
    equipment: "Strap or towel",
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
    "Heel Slides": {
      twoWeeksAgo: "Knee bending felt stiff and uncomfortable, and you could only manage a handful of reps before the joint tightened.",
      current: "The glide is smoother and you can bend further without sharp pain, though the last few degrees still feel tight.",
      threeWeeksProjection: "You should reach near full flexion with minimal stiffness, making daily movements like stairs easier.",
    },
    "Quad Sets": {
      twoWeeksAgo: "It was hard to squeeze the thigh without the kneecap feeling irritated, and the quad fatigued quickly.",
      current: "You can hold a strong contraction with better control, and the knee feels steadier when you stand.",
      threeWeeksProjection: "You’ll build enough activation to progress to weight-bearing strength drills confidently.",
    },
    "Straight Leg Raises": {
      twoWeeksAgo: "Lifting the leg caused pulling around the kneecap and you needed support from your opposite leg.",
      current: "You’re lifting smoothly with only mild effort, and the knee stays quiet throughout the movement.",
      threeWeeksProjection: "You’ll add resistance without irritation, boosting front-of-thigh strength for walking and stairs.",
    },
    "Hamstring Stretch": {
      twoWeeksAgo: "The stretch tugged uncomfortably at the back of your knee, so you had to stop early.",
      current: "You can now hold the stretch for the full time with a gentle pull and less morning stiffness.",
      threeWeeksProjection: "Expect a longer, easier stretch and better knee comfort when you first get moving each day.",
    },
  };

  return exerciseFeelings[exerciseName] || initialFeelingData;
};

export const getCurrentProgress = (): number => {
  const completedMilestones = milestones.filter(m => m.progress === 100).length;
  const totalProgress = milestones.reduce((sum, m) => sum + m.progress, 0);
  return Math.round(totalProgress / milestones.length);
};

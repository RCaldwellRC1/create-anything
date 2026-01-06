export const EXERCISE_GROUPS = [
  {
    bodyPart: "Legs",
    exercises: [
      "Squats",
      "Hamstring Curl",
      "Calf Raise",
      "Hip Abduction",
      "Hip Adduction",
      "Glute Bridge",
      "Alternating Lunges",
    ],
  },
  {
    bodyPart: "Chest",
    exercises: [
      "Chest Press",
      "Chest Press Incline",
      "Chest Press Decline",
      "Chest Flys",
      "Pullovers",
    ],
  },
  {
    bodyPart: "Back",
    exercises: [
      "Pull Up",
      "Rows (Mid)",
      "Rows (1 Arm)",
      "Rows Low",
      "Lat Pulldown",
      "Face Pulls",
      "Pullovers",
    ],
  },
  {
    bodyPart: "Shoulder",
    exercises: [
      "Shoulder Press",
      "Front Raises",
      "Lateral Raises",
      "Upright row (Wide Grip)",
      "Rear Delt Flys",
    ],
  },
  {
    bodyPart: "Arms",
    exercises: [
      "Seated Bicep Curls",
      "Long Arm Curls",
      "Hammer Curls",
      "Overhead Tricep Extension",
      "Skull Crusher",
      "Close-Grip Triceps Press",
      "Tricep Press-downs",
    ],
  },
  {
    bodyPart: "Core",
    exercises: [
      "Crunch",
      "Oblique Crunch",
      "Back Extension",
      "Front Plank (On Glide Board)",
      "Bicycle Crunch",
      "Knee Tucks",
      "Oblique Twists",
      "Ab Roller",
    ],
  },
];

// Flat list of all exercises (for backward compatibility)
export const EXERCISES = EXERCISE_GROUPS.flatMap((group) => group.exercises);

export const INCLINE_LEVELS = Array.from({ length: 16 }, (_, i) => i + 1);

export const MUSCLE_MAPS = {
  Squats:
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Hamstring Curl":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Calf Raise":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Hip Abduction":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Hip Adduction":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Glute Bridge":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Alternating Lunges":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Chest Press":
    "https://raw.createusercontent.com/f8445911-d671-42f9-b257-24c57668d00b/",
  "Chest Press Incline":
    "https://raw.createusercontent.com/f8445911-d671-42f9-b257-24c57668d00b/",
  "Chest Press Decline":
    "https://raw.createusercontent.com/f8445911-d671-42f9-b257-24c57668d00b/",
  "Chest Flys":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  Pullovers:
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Pull Up":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Rows (Mid)":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Rows (1 Arm)":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Rows Low":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Lat Pulldown":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Face Pulls":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Shoulder Press":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Front Raises":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Lateral Raises":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Upright row (Wide Grip)":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Rear Delt Flys":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Seated Bicep Curls":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Long Arm Curls":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Hammer Curls":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Overhead Tricep Extension":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Skull Crusher":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Close-Grip Triceps Press":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Tricep Press-downs":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  Crunch:
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Oblique Crunch":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Back Extension":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Front Plank (On Glide Board)":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Bicycle Crunch":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Knee Tucks":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Oblique Twists":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
  "Ab Roller":
    "https://raw.createusercontent.com/e81d349d-5158-4922-90d7-2d5cde0db2eb/",
};

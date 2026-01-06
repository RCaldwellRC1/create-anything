export const DIFFICULTY_COLORS = {
  Beginner: "#4ADE80",
  Intermediate: "#FB923C",
  Advanced: "#DC2626",
  "All Levels": "#60A5FA",
};

export function getCurrentDay(
  program,
  weekNumber,
  isEnrolled,
  isExerciseCompleted,
) {
  if (!program?.weeks) return 1;

  const week = program.weeks.find((w) => w.week_number === weekNumber);
  if (!week) return 1;

  // Get all unique days in this week
  const daysInWeek = [
    ...new Set(week.exercises.map((ex) => ex.day_number)),
  ].sort((a, b) => a - b);

  // If not enrolled, return first day
  if (!isEnrolled) return daysInWeek[0] || 1;

  // Find first incomplete day
  for (const day of daysInWeek) {
    const dayExercises = week.exercises.filter((ex) => ex.day_number === day);
    const allCompleted = dayExercises.every((ex) =>
      isExerciseCompleted(weekNumber, day, ex.exercise),
    );
    if (!allCompleted) return day;
  }

  // All days complete, return last day
  return daysInWeek[daysInWeek.length - 1] || 1;
}

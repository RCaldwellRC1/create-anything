import { useState, useEffect, useCallback } from "react";

export function useWorkoutData(selectedExercise, selectedIncline) {
  const [lastWorkoutReps, setLastWorkoutReps] = useState(null);
  const [loadingLastWorkout, setLoadingLastWorkout] = useState(false);

  const fetchLastWorkout = useCallback(async () => {
    try {
      setLoadingLastWorkout(true);
      const response = await fetch(
        `/api/workouts/calendar?exercise=${encodeURIComponent(selectedExercise)}&incline=${selectedIncline}&limit=1`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch last workout");
      }

      const data = await response.json();
      if (data.workouts && data.workouts.length > 0) {
        setLastWorkoutReps(data.workouts[0].reps);
      } else {
        setLastWorkoutReps(null);
      }
    } catch (error) {
      console.error("Error fetching last workout:", error);
      setLastWorkoutReps(null);
    } finally {
      setLoadingLastWorkout(false);
    }
  }, [selectedExercise, selectedIncline]);

  useEffect(() => {
    fetchLastWorkout();
  }, [fetchLastWorkout]);

  const saveWorkout = async (exercise, incline, reps, setNumber) => {
    try {
      const response = await fetch("/api/workouts/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exercise,
          incline,
          reps,
          setNumber,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save workout");
      }

      const data = await response.json();
      console.log("Workout saved:", data);
      return data;
    } catch (error) {
      console.error("Error saving workout:", error);
      throw error;
    }
  };

  return {
    lastWorkoutReps,
    loadingLastWorkout,
    saveWorkout,
  };
}

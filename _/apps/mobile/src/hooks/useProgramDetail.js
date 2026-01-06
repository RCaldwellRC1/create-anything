import { useState, useEffect } from "react";
import { Alert } from "react-native";
import * as Haptics from "expo-haptics";

export function useProgramDetail(id, user) {
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [completingWarmup, setCompletingWarmup] = useState(false);
  const [completingExercise, setCompletingExercise] = useState(false);

  const fetchProgramDetails = async () => {
    try {
      const response = await fetch(`/api/programs/${id}`);
      if (!response.ok) throw new Error("Failed to fetch program");

      const data = await response.json();
      setProgram(data.program);
    } catch (error) {
      console.error("Error fetching program:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchProgramDetails();
    }
  }, [id, user]);

  const handleEnroll = async () => {
    try {
      setEnrolling(true);
      const response = await fetch(`/api/programs/${id}/enroll`, {
        method: "POST",
      });

      if (!response.ok) {
        const error = await response.json();
        Alert.alert("Error", error.error || "Failed to enroll in program");
        return;
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Success!",
        "You've enrolled in this program. Let's get started!",
        [
          {
            text: "OK",
            onPress: () => {
              fetchProgramDetails();
            },
          },
        ],
      );
    } catch (error) {
      console.error("Error enrolling:", error);
      Alert.alert("Error", "Failed to enroll in program");
    } finally {
      setEnrolling(false);
    }
  };

  const handleCompleteWarmup = async (weekNumber, dayNumber, isEnrolled) => {
    if (!isEnrolled) {
      Alert.alert(
        "Enroll First",
        "Please enroll in this program to track your progress.",
      );
      return;
    }

    try {
      setCompletingWarmup(true);
      const response = await fetch("/api/programs/warmup/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programId: parseInt(id),
          weekNumber,
          dayNumber,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to complete warm-up");
      }

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      fetchProgramDetails();
    } catch (error) {
      console.error("Error completing warm-up:", error);
      Alert.alert("Error", "Failed to mark warm-up as complete");
    } finally {
      setCompletingWarmup(false);
    }
  };

  const handleCompleteExercise = async (
    weekNumber,
    dayNumber,
    exercise,
    incline,
    targetReps,
    targetSets,
    isEnrolled,
  ) => {
    if (!isEnrolled) {
      Alert.alert(
        "Enroll First",
        "Please enroll in this program to track your progress.",
      );
      return;
    }

    try {
      setCompletingExercise(true);
      const response = await fetch("/api/programs/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programId: parseInt(id),
          weekNumber,
          dayNumber,
          exercise,
          incline,
          completedReps: targetReps,
          completedSets: targetSets,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to complete exercise");
      }

      const result = await response.json();

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      if (result.programComplete) {
        Alert.alert(
          "🏆 Program Complete!",
          "Congratulations! You've completed the entire program!",
        );
      } else if (result.weekComplete) {
        Alert.alert(
          "Week Complete!",
          `Great job! Moving to Week ${result.nextWeek}`,
        );
      }

      fetchProgramDetails();
    } catch (error) {
      console.error("Error completing exercise:", error);
      Alert.alert("Error", "Failed to mark exercise as complete");
    } finally {
      setCompletingExercise(false);
    }
  };

  const isExerciseCompleted = (weekNumber, dayNumber, exercise) => {
    if (!program?.completedExercises) return false;
    return program.completedExercises.some(
      (ce) =>
        ce.week_number === weekNumber &&
        ce.day_number === dayNumber &&
        ce.exercise === exercise,
    );
  };

  const isWarmupCompleted = (weekNumber, dayNumber) => {
    if (!program?.completedWarmups) return false;
    return program.completedWarmups.some(
      (cw) => cw.week_number === weekNumber && cw.day_number === dayNumber,
    );
  };

  return {
    program,
    loading,
    enrolling,
    completingWarmup,
    completingExercise,
    handleEnroll,
    handleCompleteWarmup,
    handleCompleteExercise,
    isExerciseCompleted,
    isWarmupCompleted,
  };
}

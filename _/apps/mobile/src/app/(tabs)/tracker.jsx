import React, { useState } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { GestureDetector } from "react-native-gesture-handler";
import * as Haptics from "expo-haptics";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";
import { TrackerView } from "@/components/Tracker/TrackerView";
import { MuscleMapView } from "@/components/Tracker/MuscleMapView";
import { useSwipeGesture } from "@/hooks/useSwipeGesture";
import { useVoiceRecognition } from "@/hooks/useVoiceRecognition";
import { useWorkoutData } from "@/hooks/useWorkoutData";

export default function Tracker() {
  const insets = useSafeAreaInsets();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [selectedExercise, setSelectedExercise] = useState("Squats");
  const [selectedIncline, setSelectedIncline] = useState(10);
  const [showExerciseMenu, setShowExerciseMenu] = useState(false);
  const [showInclineMenu, setShowInclineMenu] = useState(false);
  const [repCount, setRepCount] = useState(0);
  const [setCount, setSetCount] = useState(1);
  const [isTracking, setIsTracking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showMuscleMap, setShowMuscleMap] = useState(false);
  const [workoutSessionActive, setWorkoutSessionActive] = useState(false);
  const [sessionWorkouts, setSessionWorkouts] = useState([]);
  const [showEndSetWarning, setShowEndSetWarning] = useState(false);
  const [showStartSetWarning, setShowStartSetWarning] = useState(false);

  const { lastWorkoutReps, saveWorkout } = useWorkoutData(
    selectedExercise,
    selectedIncline,
  );

  const { isListening } = useVoiceRecognition({
    isTracking,
    workoutSessionActive,
    onRepDetected: () => setRepCount((prev) => prev + 1),
    onSetTimeout: () => {
      setIsTracking(false);
      if (repCount > 0) {
        handleSaveWorkout();
      }
    },
  });

  const { panGesture } = useSwipeGesture(
    showMuscleMap,
    setShowMuscleMap,
    showExerciseMenu,
    showInclineMenu,
  );

  const handleToggleExerciseMenu = () => {
    setShowExerciseMenu(!showExerciseMenu);
    setShowInclineMenu(false);
  };

  const handleToggleInclineMenu = () => {
    setShowInclineMenu(!showInclineMenu);
    setShowExerciseMenu(false);
  };

  const handleSelectExercise = (exercise) => {
    setSelectedExercise(exercise);
    setShowExerciseMenu(false);
    setRepCount(0);
    setSetCount(1);
  };

  const handleSelectIncline = (incline) => {
    setSelectedIncline(incline);
    setShowInclineMenu(false);
    setRepCount(0);
  };

  const handleSaveWorkout = async () => {
    if (repCount > 0) {
      try {
        setIsSaving(true);
        await saveWorkout(
          selectedExercise,
          selectedIncline,
          repCount,
          setCount,
        );

        // Track in session if workout is active
        if (workoutSessionActive) {
          setSessionWorkouts((prev) => [
            ...prev,
            {
              exercise: selectedExercise,
              incline: selectedIncline,
              reps: repCount,
              setNumber: setCount,
            },
          ]);
        }

        setSetCount((prev) => prev + 1);
        setRepCount(0);
      } catch (error) {
        console.error("Error saving workout:", error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleStartWorkout = () => {
    setWorkoutSessionActive(true);
    setSessionWorkouts([]);
    setSetCount(1);
    setRepCount(0);
    setShowEndSetWarning(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleEndWorkout = async () => {
    // Check if set is active
    if (isTracking) {
      setShowEndSetWarning(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setTimeout(() => {
        setShowEndSetWarning(false);
      }, 3000);
      return;
    }

    setWorkoutSessionActive(false);
    setShowEndSetWarning(false);

    try {
      // Finalize workout and check achievements
      const response = await fetch("/api/achievements", {
        method: "POST",
      });

      if (!response.ok) {
        console.error("Failed to update achievements");
      }
    } catch (error) {
      console.error("Error ending workout:", error);
    }

    // Reset everything
    setSessionWorkouts([]);
    setSetCount(1);
    setRepCount(0);
    setIsTracking(false);

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleTrackingButtonPress = async () => {
    // Check if workout session is active
    if (!workoutSessionActive) {
      setShowStartSetWarning(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setTimeout(() => {
        setShowStartSetWarning(false);
      }, 3000);
      return;
    }

    if (!isTracking) {
      setIsTracking(true);
      setRepCount(0);
    } else {
      setIsTracking(false);
      await handleSaveWorkout();
    }
  };

  const handleRepPress = () => {
    if (!workoutSessionActive) {
      return;
    }
    setRepCount((prev) => prev + 1);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  if (!fontsLoaded) {
    return null;
  }

  // Get workout button text and color
  const getWorkoutButtonText = () => {
    if (!workoutSessionActive) {
      return "START WORKOUT";
    }
    return "END WORKOUT";
  };

  const getWorkoutButtonColor = () => {
    if (!workoutSessionActive) {
      return "#4ADE80"; // green
    }
    if (showEndSetWarning) {
      return "#F59E0B"; // amber
    }
    return "#DC2626"; // red
  };

  // Get set button text and color
  const getSetButtonText = () => {
    if (!isTracking) {
      return "START NEXT SET";
    }
    return "END SET";
  };

  const getSetButtonColor = () => {
    if (showStartSetWarning) {
      return "#F59E0B"; // amber
    }
    if (!isTracking) {
      return "#9CA3AF"; // gray
    }
    return "#FB923C"; // orange
  };

  return (
    <GestureDetector gesture={panGesture}>
      <View style={{ flex: 1, backgroundColor: "#000000" }}>
        <StatusBar style="light" />

        <View
          style={{
            paddingTop: insets.top + 12,
            paddingHorizontal: 20,
            paddingBottom: 12,
            zIndex: 100,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            onPress={
              workoutSessionActive ? handleEndWorkout : handleStartWorkout
            }
            style={{ flex: 1, marginRight: 8 }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_700Bold",
                fontSize: 15,
                color: getWorkoutButtonColor(),
                textAlign: "left",
              }}
            >
              {getWorkoutButtonText()}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleTrackingButtonPress}
            style={{ flex: 1, marginLeft: 8 }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_700Bold",
                fontSize: 15,
                color: getSetButtonColor(),
                textAlign: "right",
              }}
            >
              {getSetButtonText()}
            </Text>
          </TouchableOpacity>
        </View>

        {showMuscleMap ? (
          <MuscleMapView
            selectedExercise={selectedExercise}
            onClose={() => setShowMuscleMap(false)}
            insets={insets}
          />
        ) : (
          <TrackerView
            selectedExercise={selectedExercise}
            selectedIncline={selectedIncline}
            showExerciseMenu={showExerciseMenu}
            showInclineMenu={showInclineMenu}
            repCount={repCount}
            setCount={setCount}
            isTracking={isTracking}
            isListening={isListening}
            isSaving={isSaving}
            lastWorkoutReps={lastWorkoutReps}
            showMuscleMap={showMuscleMap}
            showStartSetWarning={showStartSetWarning}
            showEndSetWarning={showEndSetWarning}
            onToggleExerciseMenu={handleToggleExerciseMenu}
            onToggleInclineMenu={handleToggleInclineMenu}
            onSelectExercise={handleSelectExercise}
            onSelectIncline={handleSelectIncline}
            onTrackingButtonPress={handleTrackingButtonPress}
            onRepPress={handleRepPress}
            insets={insets}
          />
        )}
      </View>
    </GestureDetector>
  );
}

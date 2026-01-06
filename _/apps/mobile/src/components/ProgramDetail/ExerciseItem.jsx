import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { CheckCircle2, Circle } from "lucide-react-native";
import * as Haptics from "expo-haptics";

export function ExerciseItem({
  exercise,
  weekNumber,
  dayNumber,
  completed,
  isEnrolled,
  completingExercise,
  onComplete,
  isPreviewMode = false,
}) {
  const handlePress = () => {
    if (!completed && !isPreviewMode) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onComplete(
        weekNumber,
        dayNumber,
        exercise.exercise,
        exercise.incline,
        exercise.target_reps,
        exercise.target_sets,
      );
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={completingExercise || completed || isPreviewMode}
      style={{
        backgroundColor: "#1F1F1F",
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 2,
        borderColor: completed ? "#4ADE80" : "#1F1F1F",
      }}
    >
      {completed ? (
        <CheckCircle2 size={20} color="#4ADE80" />
      ) : (
        <Circle size={20} color="#4B5563" />
      )}

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 15,
            color: "#FFFFFF",
            marginBottom: 4,
          }}
        >
          {exercise.exercise}
        </Text>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 13,
            color: "#9CA3AF",
          }}
        >
          {exercise.target_sets} sets × {exercise.target_reps} reps • Level{" "}
          {exercise.incline}
        </Text>
        {!completed && isEnrolled && !isPreviewMode && (
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 12,
              color: "#4ADE80",
              marginTop: 4,
            }}
          >
            Tap to mark complete
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import * as Haptics from "expo-haptics";

export function ViewModeToggle({ viewMode, onViewModeChange }) {
  const handlePress = (mode) => {
    onViewModeChange(mode);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
        gap: 12,
      }}
    >
      <TouchableOpacity
        onPress={() => handlePress("workout")}
        style={{
          flex: 1,
          paddingVertical: 12,
          borderRadius: 12,
          backgroundColor: viewMode === "workout" ? "#4ADE80" : "#1F1F1F",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 15,
            color: viewMode === "workout" ? "#000000" : "#9CA3AF",
          }}
        >
          Workout
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => handlePress("warm-up")}
        style={{
          flex: 1,
          paddingVertical: 12,
          borderRadius: 12,
          backgroundColor: viewMode === "warm-up" ? "#4ADE80" : "#1F1F1F",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 15,
            color: viewMode === "warm-up" ? "#000000" : "#9CA3AF",
          }}
        >
          Warm Up
        </Text>
      </TouchableOpacity>
    </View>
  );
}

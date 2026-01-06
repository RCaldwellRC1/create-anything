import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export function TrackingButton({
  isTracking,
  showStartSetWarning,
  onPress,
  insets,
}) {
  const getButtonText = () => {
    if (showStartSetWarning) {
      return "Press Start Workout before starting sets";
    }
    return isTracking ? "END SET" : "START NEXT SET";
  };

  const getButtonStyle = () => {
    if (showStartSetWarning) {
      return {
        backgroundColor: "#2A1A1A",
        borderWidth: 1,
        borderColor: "#F59E0B",
      };
    }
    if (isTracking) {
      return {
        backgroundColor: "#2A1A1A",
        borderWidth: 1,
        borderColor: "#FC5200",
      };
    }
    return {
      backgroundColor: "#FC5200",
      borderWidth: 0,
      borderColor: "transparent",
    };
  };

  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        paddingTop: 4,
        paddingBottom: insets.bottom + 4,
        backgroundColor: "#000000",
        borderTopWidth: 1,
        borderTopColor: "#1A1A1A",
      }}
    >
      <TouchableOpacity
        style={{
          ...getButtonStyle(),
          borderRadius: 12,
          paddingVertical: 14,
          alignItems: "center",
        }}
        activeOpacity={0.8}
        onPress={onPress}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: showStartSetWarning ? 13 : 16,
            color: showStartSetWarning ? "#F59E0B" : "#FFFFFF",
          }}
        >
          {getButtonText()}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

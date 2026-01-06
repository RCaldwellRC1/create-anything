import React from "react";
import { View, Text } from "react-native";

export function StatusMessages({
  isListening,
  isSaving,
  showStartSetWarning,
  showEndSetWarning,
}) {
  return (
    <>
      {isListening && (
        <View
          style={{
            backgroundColor: "#1A2A1A",
            borderRadius: 8,
            padding: 8,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#2A4A2A",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 10,
              color: "#4ADE80",
            }}
          >
            🎤 LISTENING - COUNT OUT LOUD
          </Text>
        </View>
      )}

      {isSaving && (
        <View
          style={{
            backgroundColor: "#1A1A2A",
            borderRadius: 8,
            padding: 8,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#2A2A4A",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 10,
              color: "#60A5FA",
            }}
          >
            💾 SAVING...
          </Text>
        </View>
      )}

      {showStartSetWarning && (
        <View
          style={{
            backgroundColor: "#2A1A0A",
            borderRadius: 8,
            padding: 8,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#4A2A1A",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 10,
              color: "#F59E0B",
            }}
          >
            ⚠️ PRESS START WORKOUT FIRST
          </Text>
        </View>
      )}

      {showEndSetWarning && (
        <View
          style={{
            backgroundColor: "#2A1A0A",
            borderRadius: 8,
            padding: 8,
            alignItems: "center",
            borderWidth: 1,
            borderColor: "#4A2A1A",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 10,
              color: "#F59E0B",
            }}
          >
            ⚠️ PRESS END SET BEFORE ENDING WORKOUT
          </Text>
        </View>
      )}
    </>
  );
}

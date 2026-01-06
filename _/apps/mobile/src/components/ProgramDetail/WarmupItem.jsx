import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { CheckCircle2, Circle } from "lucide-react-native";
import * as Haptics from "expo-haptics";

export function WarmupItem({
  warmup,
  weekNumber,
  completed,
  isEnrolled,
  completingWarmup,
  onComplete,
  isPreviewMode = false,
}) {
  const handlePress = () => {
    if (!completed && !isPreviewMode) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onComplete(weekNumber, warmup.day_number);
    }
  };

  // Parse warmup content
  const warmupData =
    typeof warmup.warmup_content === "string"
      ? JSON.parse(warmup.warmup_content)
      : warmup.warmup_content;

  const warmupSteps = warmupData?.steps || warmupData?.exercises || [];
  const warmupTitle = warmupData?.title || `Day ${warmup.day_number} Warm Up`;
  const warmupInstruction = warmupData?.instruction;

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={completingWarmup || completed || isPreviewMode}
      style={{
        backgroundColor: "#1F1F1F",
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        borderWidth: 2,
        borderColor: completed ? "#4ADE80" : "#1F1F1F",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        {completed ? (
          <CheckCircle2 size={20} color="#4ADE80" />
        ) : (
          <Circle size={20} color="#4B5563" />
        )}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 15,
            color: "#FFFFFF",
            marginLeft: 8,
          }}
        >
          {warmupTitle}
        </Text>
      </View>

      {warmupSteps.length > 0 && (
        <View style={{ gap: 12 }}>
          {warmupSteps.map((step, idx) => (
            <View key={idx} style={{ marginBottom: 12, paddingLeft: 4 }}>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 14,
                  color: "#FFFFFF",
                  marginBottom: 6,
                }}
              >
                {idx + 1}. {step.exercise || step.name}
              </Text>

              {/* Duration or Reps */}
              {(step.duration || step.reps) && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_500Medium",
                    fontSize: 13,
                    color: "#4ADE80",
                    marginBottom: 4,
                  }}
                >
                  {step.duration || step.reps}
                </Text>
              )}

              {/* Main instructions/description */}
              {(step.instructions || step.description) && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_400Regular",
                    fontSize: 13,
                    color: "#D1D5DB",
                    marginBottom: 4,
                  }}
                >
                  {step.instructions || step.description}
                </Text>
              )}

              {/* Cue */}
              {step.cue && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_400Regular",
                    fontSize: 12,
                    color: "#9CA3AF",
                    fontStyle: "italic",
                    marginTop: 2,
                  }}
                >
                  💡 Cue: {step.cue}
                </Text>
              )}

              {/* Cues array */}
              {step.cues &&
                Array.isArray(step.cues) &&
                step.cues.length > 0 && (
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_400Regular",
                      fontSize: 12,
                      color: "#9CA3AF",
                      fontStyle: "italic",
                      marginTop: 2,
                    }}
                  >
                    💡 Cues: {step.cues.join(", ")}
                  </Text>
                )}

              {/* Note */}
              {step.note && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_400Regular",
                    fontSize: 12,
                    color: "#9CA3AF",
                    marginTop: 2,
                  }}
                >
                  📝 {step.note}
                </Text>
              )}

              {/* Option */}
              {step.option && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_400Regular",
                    fontSize: 12,
                    color: "#9CA3AF",
                    marginTop: 2,
                  }}
                >
                  ✨ {step.option}
                </Text>
              )}

              {/* Why */}
              {step.why && (
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_400Regular",
                    fontSize: 12,
                    color: "#6B7280",
                    fontStyle: "italic",
                    marginTop: 4,
                  }}
                >
                  ❓ Why: {step.why}
                </Text>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Bottom instruction if present */}
      {warmupInstruction && (
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 13,
            color: "#60A5FA",
            marginTop: 12,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: "#374151",
          }}
        >
          {warmupInstruction}
        </Text>
      )}

      {!completed && isEnrolled && !isPreviewMode && (
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 13,
            color: "#4ADE80",
            marginTop: 12,
          }}
        >
          Complete the warmup and check the box so it adds toward your Program
          Trophy.
        </Text>
      )}
    </TouchableOpacity>
  );
}

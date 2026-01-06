import React from "react";
import { View, Text } from "react-native";
import { Target, Sparkles } from "lucide-react-native";

export function ProgressGauge({
  repCount,
  lastWorkoutReps,
  selectedExercise,
  selectedIncline,
}) {
  // Show a "first time" message if no previous workout data
  if (lastWorkoutReps === null) {
    return (
      <View
        style={{
          backgroundColor: "#1A1A1A",
          borderRadius: 12,
          padding: 16,
          marginBottom: 8,
          borderWidth: 1,
          borderColor: "#2A2A2A",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Sparkles size={16} color="#FC5200" style={{ marginRight: 8 }} />
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 12,
              color: "#CCCCCC",
              flex: 1,
              lineHeight: 18,
            }}
          >
            First time doing{" "}
            <Text
              style={{
                color: "#FC5200",
                fontFamily: "PlusJakartaSans_600SemiBold",
              }}
            >
              {selectedExercise}, Level {selectedIncline}
            </Text>
            ! Set a baseline and beat it next time.
          </Text>
        </View>

        <View style={{ marginBottom: 8 }}>
          <View
            style={{
              height: 40,
              backgroundColor: "#0A0A0A",
              borderRadius: 8,
              overflow: "hidden",
              position: "relative",
              borderWidth: 1,
              borderColor: "#2A2A2A",
            }}
          >
            <View
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${repCount > 0 ? Math.min((repCount / 20) * 100, 100) : 0}%`,
                backgroundColor: "#FC5200",
                borderRadius: 6,
              }}
            />

            <View
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_700Bold",
                  fontSize: 16,
                  color: repCount > 0 ? "#FFFFFF" : "#666666",
                }}
              >
                {repCount} reps
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 10,
                color: "#999999",
              }}
            >
              💪 Every rep counts!
            </Text>
          </View>
        </View>
      </View>
    );
  }

  // Show the comparison gauge if we have previous data
  return (
    <View
      style={{
        backgroundColor: "#1A1A1A",
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: "#2A2A2A",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Target size={16} color="#FC5200" style={{ marginRight: 8 }} />
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 12,
            color: "#CCCCCC",
            flex: 1,
            lineHeight: 18,
          }}
        >
          Last time on{" "}
          <Text
            style={{
              color: "#FC5200",
              fontFamily: "PlusJakartaSans_600SemiBold",
            }}
          >
            {selectedExercise}, Level {selectedIncline}
          </Text>{" "}
          you did{" "}
          <Text
            style={{
              color: "#FFFFFF",
              fontFamily: "PlusJakartaSans_700Bold",
            }}
          >
            {lastWorkoutReps}
          </Text>{" "}
          reps. Let's beat that on this set!
        </Text>
      </View>

      <View style={{ marginBottom: 8 }}>
        <View
          style={{
            height: 40,
            backgroundColor: "#0A0A0A",
            borderRadius: 8,
            overflow: "hidden",
            position: "relative",
            borderWidth: 1,
            borderColor: "#2A2A2A",
          }}
        >
          <View
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${Math.min((repCount / (lastWorkoutReps * 1.5)) * 100, 100)}%`,
              backgroundColor:
                repCount >= lastWorkoutReps ? "#4ADE80" : "#FC5200",
              borderRadius: 6,
            }}
          />

          <View
            style={{
              position: "absolute",
              left: `${Math.min((lastWorkoutReps / (lastWorkoutReps * 1.5)) * 100, 100)}%`,
              top: 0,
              bottom: 0,
              width: 2,
              backgroundColor: "#FFFFFF",
              zIndex: 10,
            }}
          >
            <View
              style={{
                position: "absolute",
                top: -6,
                left: -5,
                width: 12,
                height: 12,
                backgroundColor: "#FFFFFF",
                borderRadius: 6,
              }}
            />
          </View>

          <View
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_700Bold",
                fontSize: 16,
                color: repCount > 0 ? "#FFFFFF" : "#666666",
              }}
            >
              {repCount} / {lastWorkoutReps}
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
            }}
          >
            <View
              style={{
                width: 12,
                height: 12,
                backgroundColor: "#FFFFFF",
                borderRadius: 6,
              }}
            />
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 10,
                color: "#999999",
              }}
            >
              Target ({lastWorkoutReps})
            </Text>
          </View>
          {repCount >= lastWorkoutReps && (
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 10,
                color: "#4ADE80",
              }}
            >
              🔥 CRUSHING IT!
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}

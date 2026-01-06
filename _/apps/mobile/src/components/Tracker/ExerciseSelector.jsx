import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { ChevronDown } from "lucide-react-native";
import { EXERCISE_GROUPS } from "@/constants/exercises";

export function ExerciseSelector({
  selectedExercise,
  showMenu,
  onToggleMenu,
  onSelectExercise,
}) {
  return (
    <View style={{ flex: 1 }}>
      <Text
        style={{
          fontFamily: "PlusJakartaSans_500Medium",
          fontSize: 10,
          color: "#999999",
          marginBottom: 4,
        }}
      >
        EXERCISE
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: "#1A1A1A",
          borderRadius: 8,
          padding: 8,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#2A2A2A",
        }}
        activeOpacity={0.7}
        onPress={onToggleMenu}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 12,
            color: "#FFFFFF",
          }}
          numberOfLines={1}
        >
          {selectedExercise.toUpperCase()}
        </Text>
        <ChevronDown
          size={16}
          color="#FC5200"
          style={{
            transform: [{ rotate: showMenu ? "180deg" : "0deg" }],
          }}
        />
      </TouchableOpacity>

      {showMenu && (
        <View
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: 8,
            marginTop: 8,
            padding: 4,
            maxHeight: 300,
            borderWidth: 1,
            borderColor: "#2A2A2A",
            position: "absolute",
            top: 40,
            left: 0,
            right: 0,
            zIndex: 1000,
          }}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {EXERCISE_GROUPS.map((group) => (
              <View key={group.bodyPart} style={{ marginBottom: 8 }}>
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_700Bold",
                    fontSize: 11,
                    color: "#FC5200",
                    paddingHorizontal: 8,
                    paddingVertical: 6,
                    textTransform: "uppercase",
                  }}
                >
                  {group.bodyPart}
                </Text>
                {group.exercises.map((exercise) => (
                  <TouchableOpacity
                    key={exercise}
                    style={{
                      padding: 8,
                      paddingLeft: 16,
                      borderRadius: 6,
                      backgroundColor:
                        selectedExercise === exercise
                          ? "#2A2A2A"
                          : "transparent",
                    }}
                    onPress={() => onSelectExercise(exercise)}
                  >
                    <Text
                      style={{
                        fontFamily: "PlusJakartaSans_500Medium",
                        fontSize: 12,
                        color:
                          selectedExercise === exercise ? "#FC5200" : "#FFFFFF",
                      }}
                    >
                      {exercise}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

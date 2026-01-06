import React from "react";
import { View, Text } from "react-native";
import { CheckCircle2, Calendar } from "lucide-react-native";
import { ExerciseItem } from "./ExerciseItem";

// Week color mapping
const WEEK_COLORS = {
  1: "#4ADE80", // Green
  2: "#FF6B35", // Orange
  3: "#60A5FA", // Blue
  4: "#8B5CF6", // Purple
};

export function WeekSection({
  week,
  isCurrentWeek,
  isEnrolled,
  completingExercise,
  isExerciseCompleted,
  onCompleteExercise,
  isPreviewMode = false,
}) {
  const weekCompleted =
    week.exercises.length > 0 &&
    week.exercises.every((ex) =>
      isExerciseCompleted(week.week_number, ex.day_number, ex.exercise),
    );

  // Group exercises by day
  const exercisesByDay = week.exercises.reduce((acc, ex) => {
    if (!acc[ex.day_number]) {
      acc[ex.day_number] = [];
    }
    acc[ex.day_number].push(ex);
    return acc;
  }, {});

  // Get day titles from warmups
  const dayTitles =
    week.warmups?.reduce((acc, warmup) => {
      acc[warmup.day_number] = warmup.day_title;
      return acc;
    }, {}) || {};

  const weekColor = WEEK_COLORS[week.week_number] || "#4ADE80";

  return (
    <View style={{ marginBottom: 24 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        {weekCompleted ? (
          <CheckCircle2 size={20} color="#4ADE80" />
        ) : (
          <Calendar size={20} color="#9CA3AF" />
        )}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 18,
            color: isCurrentWeek ? "#4ADE80" : "#FFFFFF",
            marginLeft: 8,
          }}
        >
          Week {week.week_number}
        </Text>
      </View>

      {Object.keys(exercisesByDay)
        .sort((a, b) => a - b)
        .map((dayNumber) => {
          const dayExercises = exercisesByDay[dayNumber];
          const dayTitle = dayTitles[dayNumber];

          return (
            <View key={dayNumber} style={{ marginBottom: 16 }}>
              {/* Day Title Header */}
              {dayTitle && (
                <View
                  style={{
                    backgroundColor: weekColor,
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                >
                  {(() => {
                    // Check if title contains a period followed by more text (instruction)
                    const match = dayTitle.match(/^(Day \d+: [^.]+\.)\s*(.*)$/);
                    if (match) {
                      const [, mainTitle, instruction] = match;
                      return (
                        <View>
                          <Text
                            style={{
                              fontFamily: "PlusJakartaSans_700Bold",
                              fontSize: 16,
                              color: "#000000",
                              textAlign: "center",
                            }}
                          >
                            {mainTitle}
                          </Text>
                          {instruction && (
                            <Text
                              style={{
                                fontFamily: "PlusJakartaSans_400Regular",
                                fontSize: 14,
                                color: "#000000",
                                textAlign: "center",
                                marginTop: 4,
                              }}
                            >
                              {instruction}
                            </Text>
                          )}
                        </View>
                      );
                    }
                    // Fallback to original single text
                    return (
                      <Text
                        style={{
                          fontFamily: "PlusJakartaSans_700Bold",
                          fontSize: 16,
                          color: "#000000",
                          textAlign: "center",
                        }}
                      >
                        Day {dayNumber}: {dayTitle}
                      </Text>
                    );
                  })()}
                </View>
              )}

              {/* Exercises for this day */}
              {dayExercises.map((exercise) => {
                const completed = isExerciseCompleted(
                  week.week_number,
                  exercise.day_number,
                  exercise.exercise,
                );

                return (
                  <ExerciseItem
                    key={exercise.id}
                    exercise={exercise}
                    weekNumber={week.week_number}
                    dayNumber={exercise.day_number}
                    completed={completed}
                    isEnrolled={isEnrolled}
                    completingExercise={completingExercise}
                    onComplete={onCompleteExercise}
                    isPreviewMode={isPreviewMode}
                  />
                );
              })}
            </View>
          );
        })}

      {week.exercises.length === 0 && (
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 14,
            color: "#6B7280",
            fontStyle: "italic",
          }}
        >
          No exercises for this week yet
        </Text>
      )}
    </View>
  );
}

import React from "react";
import { View, Text } from "react-native";
import { Calendar } from "lucide-react-native";
import { WarmupItem } from "./WarmupItem";

// Week color mapping
const WEEK_COLORS = {
  1: "#4ADE80", // Green
  2: "#FF6B35", // Orange
  3: "#60A5FA", // Blue
  4: "#8B5CF6", // Purple
};

export function WarmupWeekSection({
  week,
  isCurrentWeek,
  currentDay,
  isEnrolled,
  completingWarmup,
  isWarmupCompleted,
  onCompleteWarmup,
  isPreviewMode = false,
}) {
  // For current week or if not enrolled, only show current day's warm-up
  // For past weeks, show all
  // In preview mode, show all warmups
  const shouldShowOnlyCurrentDay =
    (week.week_number === isCurrentWeek || !isEnrolled) && !isPreviewMode;
  const warmupsToShow = shouldShowOnlyCurrentDay
    ? week.warmups.filter((w) => w.day_number === currentDay)
    : week.warmups;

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
        <Calendar size={20} color="#9CA3AF" />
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

      {warmupsToShow && warmupsToShow.length > 0 ? (
        warmupsToShow.map((warmup) => {
          const completed = isWarmupCompleted(
            week.week_number,
            warmup.day_number,
          );

          return (
            <View key={warmup.day_number} style={{ marginBottom: 16 }}>
              {/* Day Title Header */}
              {warmup.day_title && (
                <View
                  style={{
                    backgroundColor: weekColor,
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_700Bold",
                      fontSize: 16,
                      color: "#000000",
                      textAlign: "center",
                    }}
                  >
                    Day {warmup.day_number}: {warmup.day_title}
                  </Text>
                </View>
              )}

              <WarmupItem
                warmup={warmup}
                weekNumber={week.week_number}
                completed={completed}
                isEnrolled={isEnrolled}
                completingWarmup={completingWarmup}
                onComplete={onCompleteWarmup}
                isPreviewMode={isPreviewMode}
              />
            </View>
          );
        })
      ) : (
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 14,
            color: "#6B7280",
            fontStyle: "italic",
          }}
        >
          No warm-up details for this week yet
        </Text>
      )}
    </View>
  );
}

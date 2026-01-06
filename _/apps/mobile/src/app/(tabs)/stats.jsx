import React, { useState, useEffect, useCallback } from "react";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect } from "@react-navigation/native";
import { Trophy, Flame, Target, TrendingUp } from "lucide-react-native";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";

export default function Stats() {
  const insets = useSafeAreaInsets();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [achievements, setAchievements] = useState([]);
  const [stats, setStats] = useState({
    totalReps: 0,
    totalWorkoutDays: 0,
    currentStreak: 0,
    workoutsThisWeek: 0,
  });
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadAchievements();
    }, []),
  );

  const loadAchievements = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/achievements");

      if (!response.ok) {
        throw new Error("Failed to fetch achievements");
      }

      const data = await response.json();
      setAchievements(data.achievements);
      setStats(data.stats);
    } catch (error) {
      console.error("Error loading achievements:", error);
    } finally {
      setLoading(false);
    }
  };

  const hasAchievement = (type, specificCheck) => {
    return achievements.some((achievement) => {
      if (achievement.achievement_type !== type) return false;
      if (specificCheck) return specificCheck(achievement);
      return true;
    });
  };

  const getAchievementCount = (type) => {
    return achievements.filter((a) => a.achievement_type === type).length;
  };

  const getInclinePRs = () => {
    return achievements.filter((a) => a.achievement_type === "incline_pr");
  };

  const TrophyCard = ({ title, description, unlocked, icon, count }) => (
    <View
      style={{
        backgroundColor: unlocked ? "#1A1A1A" : "#0A0A0A",
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        borderWidth: 2,
        borderColor: unlocked ? "#FC5200" : "#1A1A1A",
        opacity: unlocked ? 1 : 0.5,
        flex: 1,
      }}
    >
      <View
        style={{
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <View
          style={{
            backgroundColor: unlocked ? "#FC520020" : "#1A1A1A",
            borderRadius: 10,
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          {icon}
        </View>
        {count > 1 && (
          <View
            style={{
              backgroundColor: "#FC5200",
              borderRadius: 10,
              paddingHorizontal: 6,
              paddingVertical: 2,
              position: "absolute",
              top: -4,
              right: -4,
            }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 9,
                color: "#FFFFFF",
              }}
            >
              ×{count}
            </Text>
          </View>
        )}
      </View>
      <Text
        style={{
          fontFamily: "PlusJakartaSans_600SemiBold",
          fontSize: 13,
          color: unlocked ? "#FFFFFF" : "#666666",
          textAlign: "center",
          marginBottom: 4,
        }}
        numberOfLines={2}
      >
        {title}
      </Text>
      <Text
        style={{
          fontFamily: "PlusJakartaSans_400Regular",
          fontSize: 11,
          color: unlocked ? "#999999" : "#444444",
          textAlign: "center",
        }}
        numberOfLines={2}
      >
        {description}
      </Text>
    </View>
  );

  // Helper function to chunk achievements into pairs
  const chunkArray = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  };

  if (!fontsLoaded || loading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <StatusBar style="light" />
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 16,
            color: "#999999",
          }}
        >
          Loading...
        </Text>
      </View>
    );
  }

  const inclinePRs = getInclinePRs();

  // Prepare trophy shelf achievements
  const trophyShelfAchievements = [
    {
      title: "First Workout",
      description: "Complete your first workout",
      unlocked: hasAchievement("first_workout"),
      icon: (
        <Trophy
          size={20}
          color={hasAchievement("first_workout") ? "#FC5200" : "#444444"}
        />
      ),
    },
    {
      title: "3 Workouts in a Week",
      description: "Train 3 times in one week",
      unlocked: hasAchievement("three_workouts_week"),
      count: getAchievementCount("three_workouts_week"),
      icon: (
        <Target
          size={20}
          color={hasAchievement("three_workouts_week") ? "#FC5200" : "#444444"}
        />
      ),
    },
    {
      title: "7 Day Streak",
      description: "Workout for 7 consecutive days",
      unlocked: hasAchievement("streak_7_days"),
      count: getAchievementCount("streak_7_days"),
      icon: (
        <Flame
          size={20}
          color={hasAchievement("streak_7_days") ? "#FC5200" : "#444444"}
        />
      ),
    },
  ];

  // Prepare rep milestone achievements
  const repMilestoneAchievements = [100, 500, 1000, 2000, 5000].map(
    (milestone) => {
      const unlocked = hasAchievement(`reps_${milestone}`);
      return {
        title: `${milestone.toLocaleString()} Total Reps`,
        description: `Reach ${milestone.toLocaleString()} total reps`,
        unlocked,
        icon: <Trophy size={20} color={unlocked ? "#FC5200" : "#444444"} />,
      };
    },
  );

  // Prepare PR achievements
  const prAchievements =
    inclinePRs.length > 0
      ? inclinePRs.map((pr, index) => ({
          key: `pr-${index}`,
          title: `${pr.metadata.exercise} PR`,
          description: `Reached level ${pr.metadata.incline}`,
          unlocked: true,
          icon: <TrendingUp size={20} color="#FC5200" />,
        }))
      : [
          {
            title: "Incline PR",
            description: "Set a new personal record on any exercise",
            unlocked: false,
            icon: <TrendingUp size={20} color="#444444" />,
          },
        ];

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 28,
            color: "#FFFFFF",
            textAlign: "center",
            marginBottom: 8,
          }}
        >
          🏆 Achievements
        </Text>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 14,
            color: "#999999",
            textAlign: "center",
          }}
        >
          {achievements.length} trophies earned
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Overview */}
        <View
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: 16,
            padding: 20,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: "#2A2A2A",
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 16,
              color: "#999999",
              marginBottom: 16,
            }}
          >
            Your Stats
          </Text>
          <View style={{ gap: 12 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_500Medium",
                  fontSize: 14,
                  color: "#FFFFFF",
                }}
              >
                Total Reps
              </Text>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 14,
                  color: "#FC5200",
                }}
              >
                {stats.totalReps.toLocaleString()}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_500Medium",
                  fontSize: 14,
                  color: "#FFFFFF",
                }}
              >
                Current Streak
              </Text>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 14,
                  color: "#FC5200",
                }}
              >
                {stats.currentStreak} days
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_500Medium",
                  fontSize: 14,
                  color: "#FFFFFF",
                }}
              >
                Workouts This Week
              </Text>
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 14,
                  color: "#FC5200",
                }}
              >
                {stats.workoutsThisWeek}
              </Text>
            </View>
          </View>
        </View>

        {/* Achievement Shelves */}
        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 18,
            color: "#FFFFFF",
            marginBottom: 12,
          }}
        >
          Trophy Shelf
        </Text>

        {chunkArray(trophyShelfAchievements, 2).map((row, rowIndex) => (
          <View
            key={`trophy-shelf-${rowIndex}`}
            style={{
              flexDirection: "row",
              gap: 8,
            }}
          >
            {row.map((achievement, colIndex) => (
              <TrophyCard
                key={`trophy-shelf-${rowIndex}-${colIndex}`}
                {...achievement}
              />
            ))}
            {row.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}

        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 18,
            color: "#FFFFFF",
            marginTop: 24,
            marginBottom: 12,
          }}
        >
          Rep Milestones
        </Text>

        {chunkArray(repMilestoneAchievements, 2).map((row, rowIndex) => (
          <View
            key={`rep-milestone-${rowIndex}`}
            style={{
              flexDirection: "row",
              gap: 8,
            }}
          >
            {row.map((achievement, colIndex) => (
              <TrophyCard
                key={`rep-${rowIndex}-${colIndex}`}
                {...achievement}
              />
            ))}
            {row.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}

        <Text
          style={{
            fontFamily: "PlusJakartaSans_600SemiBold",
            fontSize: 18,
            color: "#FFFFFF",
            marginTop: 24,
            marginBottom: 12,
          }}
        >
          Personal Records
        </Text>

        {chunkArray(prAchievements, 2).map((row, rowIndex) => (
          <View
            key={`pr-${rowIndex}`}
            style={{
              flexDirection: "row",
              gap: 8,
            }}
          >
            {row.map((achievement, colIndex) => (
              <TrophyCard
                key={achievement.key || `pr-${rowIndex}-${colIndex}`}
                {...achievement}
              />
            ))}
            {row.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

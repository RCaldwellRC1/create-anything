import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  Trophy,
  Flame,
  Zap,
  Dumbbell,
  Heart,
  Clock,
  CheckCircle2,
  Eye,
} from "lucide-react-native";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";
import useUser from "@/utils/auth/useUser";

const PROGRAM_ICONS = {
  "Beginner Strength": Dumbbell,
  "Calorie Torcher": Flame,
  "Intermediate Strength": Zap,
  "Advanced Strength": Trophy,
  "Flexibility/Stretching/Pilates": Heart,
  "All Legs": Dumbbell,
  "All Upper Body": Dumbbell,
  "All Core": Dumbbell,
  "Coming Soon": Clock,
};

const DIFFICULTY_COLORS = {
  Beginner: "#4ADE80",
  Intermediate: "#FB923C",
  Advanced: "#DC2626",
  "All Levels": "#60A5FA",
};

export default function Programs() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { data: user, loading: userLoading } = useUser();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrograms();
  }, [user]);

  const fetchPrograms = async () => {
    try {
      const response = await fetch("/api/programs");
      if (!response.ok) throw new Error("Failed to fetch programs");

      const data = await response.json();
      setPrograms(data.programs);
    } catch (error) {
      console.error("Error fetching programs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProgramPress = (program) => {
    if (program.is_coming_soon) return;
    router.push(`/program/${program.id}`);
  };

  const handlePreviewPress = (e, programId) => {
    e.stopPropagation();
    router.push(`/program/${programId}?preview=true`);
  };

  if (!fontsLoaded || loading || userLoading) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar style="light" />

      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 20,
          paddingBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 32,
            color: "#FFFFFF",
            marginBottom: 8,
          }}
        >
          Programs
        </Text>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_400Regular",
            fontSize: 16,
            color: "#9CA3AF",
          }}
        >
          Guided Training Programs
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {programs.map((program) => {
          const Icon = PROGRAM_ICONS[program.name] || Dumbbell;
          const difficultyColor =
            DIFFICULTY_COLORS[program.difficulty] || "#60A5FA";
          const isActive = program.userProgress?.is_active;
          const isCompleted = program.userProgress?.completed_at;
          const currentWeek = program.userProgress?.current_week || 1;

          // Determine the week button text
          let weekButtonText = "Begin";
          let weekButtonColor = "#4ADE80";

          if (isCompleted) {
            weekButtonText = "Finished";
            weekButtonColor = "#60A5FA";
          } else if (isActive) {
            weekButtonText = `Week ${currentWeek}`;
            weekButtonColor = "#4ADE80";
          }

          return (
            <TouchableOpacity
              key={program.id}
              onPress={() => handleProgramPress(program)}
              disabled={program.is_coming_soon}
              style={{
                backgroundColor: program.is_coming_soon ? "#1A1A1A" : "#1F1F1F",
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                borderWidth: isActive ? 2 : 0,
                borderColor: isActive ? "#4ADE80" : "transparent",
                opacity: program.is_coming_soon ? 0.5 : 1,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 12,
                }}
              >
                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <Icon size={24} color={difficultyColor} />
                    <Text
                      style={{
                        fontFamily: "PlusJakartaSans_700Bold",
                        fontSize: 20,
                        color: "#FFFFFF",
                        marginLeft: 12,
                        flex: 1,
                      }}
                    >
                      {program.name}
                    </Text>
                  </View>

                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_400Regular",
                      fontSize: 14,
                      color: "#9CA3AF",
                      marginBottom: 12,
                      lineHeight: 20,
                    }}
                  >
                    {program.description}
                  </Text>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: `${weekButtonColor}20`,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 8,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: "PlusJakartaSans_600SemiBold",
                          fontSize: 12,
                          color: weekButtonColor,
                        }}
                      >
                        {weekButtonText}
                      </Text>
                    </View>

                    {/* Preview Button - only show for non-enrolled, non-coming-soon programs */}
                    {!isActive && !isCompleted && !program.is_coming_soon && (
                      <TouchableOpacity
                        onPress={(e) => handlePreviewPress(e, program.id)}
                        style={{
                          backgroundColor: "#374151",
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                          borderRadius: 8,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Eye size={14} color="#9CA3AF" />
                        <Text
                          style={{
                            fontFamily: "PlusJakartaSans_600SemiBold",
                            fontSize: 12,
                            color: "#9CA3AF",
                          }}
                        >
                          Preview
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

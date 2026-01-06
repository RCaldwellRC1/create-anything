import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";
import { Eye } from "lucide-react-native";
import useUser from "@/utils/auth/useUser";
import { useProgramDetail } from "@/hooks/useProgramDetail";
import { getCurrentDay } from "@/utils/programHelpers";
import { ProgramHeader } from "@/components/ProgramDetail/ProgramHeader";
import { ViewModeToggle } from "@/components/ProgramDetail/ViewModeToggle";
import { WeekSection } from "@/components/ProgramDetail/WeekSection";
import { WarmupWeekSection } from "@/components/ProgramDetail/WarmupWeekSection";
import { EnrollButton } from "@/components/ProgramDetail/EnrollButton";

export default function ProgramDetail() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id, preview } = useLocalSearchParams();
  const { data: user, loading: userLoading } = useUser();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const {
    program,
    loading,
    enrolling,
    completingWarmup,
    completingExercise,
    handleEnroll,
    handleCompleteWarmup,
    handleCompleteExercise,
    isExerciseCompleted,
    isWarmupCompleted,
  } = useProgramDetail(id, user);

  const [viewMode, setViewMode] = useState("workout");

  const isPreviewMode = preview === "true";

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
        <ActivityIndicator
          size="large"
          color="#FFFFFF"
          testID="activity-indicator"
        />
      </View>
    );
  }

  if (!program) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#000000",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF" }}>Program not found</Text>
      </View>
    );
  }

  const isEnrolled = program.userProgress?.is_active;
  const isCompleted = program.userProgress?.completed_at;
  const currentWeek = program.userProgress?.current_week || 1;

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar style="light" />

      <ProgramHeader
        programName={program.name}
        onBack={() => router.back()}
        insets={insets}
        isPreviewMode={isPreviewMode}
      />

      {/* Preview Mode Banner */}
      {isPreviewMode && (
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: "#374151",
            paddingVertical: 12,
            paddingHorizontal: 20,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <Eye size={16} color="#9CA3AF" />
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 14,
              color: "#9CA3AF",
            }}
          >
            Preview Mode - Tap to exit
          </Text>
        </TouchableOpacity>
      )}

      <ViewModeToggle viewMode={viewMode} onViewModeChange={setViewMode} />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: 8,
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {viewMode === "workout" && program.weeks && program.weeks.length > 0 ? (
          program.weeks.map((week) => {
            const isCurrentWeek =
              week.week_number === currentWeek && isEnrolled;

            return (
              <WeekSection
                key={week.id}
                week={week}
                isCurrentWeek={isCurrentWeek}
                isEnrolled={isEnrolled}
                completingExercise={completingExercise}
                isExerciseCompleted={isExerciseCompleted}
                onCompleteExercise={(
                  weekNum,
                  dayNum,
                  exercise,
                  incline,
                  reps,
                  sets,
                ) =>
                  handleCompleteExercise(
                    weekNum,
                    dayNum,
                    exercise,
                    incline,
                    reps,
                    sets,
                    isEnrolled,
                  )
                }
                isPreviewMode={isPreviewMode}
              />
            );
          })
        ) : viewMode === "warm-up" &&
          program.weeks &&
          program.weeks.length > 0 ? (
          program.weeks.map((week) => {
            const isCurrentWeek =
              week.week_number === currentWeek && isEnrolled;
            const currentDay = getCurrentDay(
              week.week_number,
              program,
              isEnrolled,
              isExerciseCompleted,
            );

            return (
              <WarmupWeekSection
                key={week.id}
                week={week}
                isCurrentWeek={isCurrentWeek}
                currentDay={currentDay}
                isEnrolled={isEnrolled}
                completingWarmup={completingWarmup}
                isWarmupCompleted={isWarmupCompleted}
                onCompleteWarmup={(weekNum, dayNum) =>
                  handleCompleteWarmup(weekNum, dayNum, isEnrolled)
                }
                isPreviewMode={isPreviewMode}
              />
            );
          })
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 40 }}>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_400Regular",
                fontSize: 15,
                color: "#9CA3AF",
                textAlign: "center",
              }}
            >
              {viewMode === "workout"
                ? "This program's exercises will be available soon."
                : "Warm-up details will be available soon."}
            </Text>
          </View>
        )}
      </ScrollView>

      {!isEnrolled && !isCompleted && !isPreviewMode && (
        <EnrollButton
          enrolling={enrolling}
          onEnroll={handleEnroll}
          insets={insets}
        />
      )}
    </View>
  );
}

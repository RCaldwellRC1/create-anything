import React from "react";
import { View, ScrollView } from "react-native";
import { ExerciseSelector } from "./ExerciseSelector";
import { InclineSelector } from "./InclineSelector";
import { RepCounter } from "./RepCounter";
import { SetCounter } from "./SetCounter";
import { ProgressGauge } from "./ProgressGauge";
import { StatusMessages } from "./StatusMessages";
import { SwipeHint } from "./SwipeHint";

export function TrackerView({
  selectedExercise,
  selectedIncline,
  showExerciseMenu,
  showInclineMenu,
  repCount,
  setCount,
  isTracking,
  isListening,
  isSaving,
  lastWorkoutReps,
  showMuscleMap,
  showStartSetWarning,
  showEndSetWarning,
  onToggleExerciseMenu,
  onToggleInclineMenu,
  onSelectExercise,
  onSelectIncline,
  onTrackingButtonPress,
  onRepPress,
  insets,
}) {
  return (
    <>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!showMuscleMap}
      >
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
          <ExerciseSelector
            selectedExercise={selectedExercise}
            showMenu={showExerciseMenu}
            onToggleMenu={onToggleExerciseMenu}
            onSelectExercise={onSelectExercise}
          />
          <InclineSelector
            selectedIncline={selectedIncline}
            showMenu={showInclineMenu}
            onToggleMenu={onToggleInclineMenu}
            onSelectIncline={onSelectIncline}
          />
        </View>

        <View style={{ flexDirection: "row", gap: 8, marginBottom: 8 }}>
          <RepCounter
            repCount={repCount}
            isListening={isListening}
            onPress={onRepPress}
          />
          <SetCounter setCount={setCount} />
        </View>

        <ProgressGauge
          repCount={repCount}
          lastWorkoutReps={lastWorkoutReps}
          selectedExercise={selectedExercise}
          selectedIncline={selectedIncline}
        />

        <StatusMessages
          isListening={isListening}
          isSaving={isSaving}
          showStartSetWarning={showStartSetWarning}
          showEndSetWarning={showEndSetWarning}
        />
      </ScrollView>

      {!showMuscleMap && !showExerciseMenu && !showInclineMenu && (
        <SwipeHint direction="left" />
      )}
    </>
  );
}

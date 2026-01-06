import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { MUSCLE_MAPS } from "@/constants/exercises";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function MuscleMapView({ selectedExercise, onClose, insets }) {
  // Safely handle insets with proper fallbacks
  const safeInsets = insets || { bottom: 0, top: 0 };
  const bottomPadding = (safeInsets.bottom || 0) + 24;

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 20,
          paddingBottom: bottomPadding,
          alignItems: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 24,
            color: "#FFFFFF",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          {selectedExercise.toUpperCase()}
        </Text>

        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 14,
            color: "#999999",
            marginBottom: 32,
            textAlign: "center",
          }}
        >
          Muscle Activation Map
        </Text>

        <Image
          source={{
            uri: MUSCLE_MAPS[selectedExercise] || MUSCLE_MAPS["Chest Press"],
          }}
          style={{
            width: SCREEN_WIDTH - 48,
            height: (SCREEN_WIDTH - 48) * 0.66,
            borderRadius: 16,
            backgroundColor: "#1A1A1A",
          }}
          contentFit="contain"
        />

        <View
          style={{
            marginTop: 32,
            backgroundColor: "#1A1A1A",
            borderRadius: 12,
            padding: 20,
            width: "100%",
            borderWidth: 1,
            borderColor: "#2A2A2A",
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 16,
              color: "#FC5200",
              marginBottom: 12,
            }}
          >
            Primary Muscles (Red)
          </Text>
          <Text
            style={{
              fontFamily: "PlusJakartaSans_400Regular",
              fontSize: 14,
              color: "#CCCCCC",
              lineHeight: 20,
            }}
          >
            The highlighted red muscles show the primary muscle groups activated
            during this exercise on the Total Gym.
          </Text>
        </View>

        <TouchableOpacity
          style={{
            marginTop: 24,
            backgroundColor: "#FC5200",
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 32,
          }}
          onPress={onClose}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 16,
              color: "#FFFFFF",
            }}
          >
            Back to Tracker
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

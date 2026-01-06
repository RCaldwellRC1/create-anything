import React from "react";
import { View, Text, Pressable } from "react-native";
import { Mic } from "lucide-react-native";

export function RepCounter({ repCount, isListening, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1 }}>
      <View
        style={{
          backgroundColor: "#1A1A1A",
          borderRadius: 12,
          padding: 16,
          alignItems: "center",
          borderWidth: 2,
          borderColor: "#FC5200",
          minHeight: 120,
          justifyContent: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            marginBottom: 4,
          }}
        >
          <Text
            style={{
              fontFamily: "PlusJakartaSans_500Medium",
              fontSize: 10,
              color: "#999999",
            }}
          >
            REPS
          </Text>
          {isListening && <Mic size={10} color="#4ADE80" />}
        </View>
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 56,
            color: "#FC5200",
          }}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {repCount}
        </Text>
      </View>
    </Pressable>
  );
}

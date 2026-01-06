import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

export function EnrollButton({ enrolling, onEnroll, insets }) {
  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: insets.bottom + 16,
        backgroundColor: "#000000",
        borderTopWidth: 1,
        borderTopColor: "#1F1F1F",
      }}
    >
      <TouchableOpacity
        onPress={onEnroll}
        disabled={enrolling}
        style={{
          backgroundColor: "#4ADE80",
          borderRadius: 12,
          paddingVertical: 16,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {enrolling ? (
          <ActivityIndicator color="#000000" />
        ) : (
          <Text
            style={{
              fontFamily: "PlusJakartaSans_700Bold",
              fontSize: 16,
              color: "#000000",
            }}
          >
            Start Program
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

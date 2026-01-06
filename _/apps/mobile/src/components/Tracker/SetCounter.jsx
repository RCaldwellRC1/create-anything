import React from "react";
import { View, Text } from "react-native";

export function SetCounter({ setCount }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#1A1A1A",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#2A2A2A",
        minHeight: 120,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontFamily: "PlusJakartaSans_500Medium",
          fontSize: 10,
          color: "#999999",
          marginBottom: 4,
        }}
      >
        SET
      </Text>
      <Text
        style={{
          fontFamily: "PlusJakartaSans_700Bold",
          fontSize: 56,
          color: "#FFFFFF",
        }}
      >
        {setCount}
      </Text>
    </View>
  );
}

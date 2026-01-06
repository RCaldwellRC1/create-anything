import React from "react";
import { View } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";

export function SwipeHint({ direction }) {
  if (direction === "left") {
    return (
      <View
        style={{
          position: "absolute",
          right: 0,
          top: "50%",
          backgroundColor: "#FC520030",
          paddingVertical: 40,
          paddingLeft: 12,
          paddingRight: 4,
          borderTopLeftRadius: 20,
          borderBottomLeftRadius: 20,
        }}
      >
        <ChevronLeft size={24} color="#FC5200" />
      </View>
    );
  }

  return (
    <View
      style={{
        position: "absolute",
        left: 0,
        top: "50%",
        backgroundColor: "#FC520030",
        paddingVertical: 40,
        paddingRight: 12,
        paddingLeft: 4,
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        zIndex: 10,
      }}
    >
      <ChevronRight size={24} color="#FC5200" />
    </View>
  );
}

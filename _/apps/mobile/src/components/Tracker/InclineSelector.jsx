import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { ChevronDown } from "lucide-react-native";
import { INCLINE_LEVELS } from "@/constants/exercises";

export function InclineSelector({
  selectedIncline,
  showMenu,
  onToggleMenu,
  onSelectIncline,
}) {
  return (
    <View style={{ width: 100 }}>
      <Text
        style={{
          fontFamily: "PlusJakartaSans_500Medium",
          fontSize: 10,
          color: "#999999",
          marginBottom: 4,
        }}
      >
        INCLINE
      </Text>
      <TouchableOpacity
        style={{
          backgroundColor: "#1A1A1A",
          borderRadius: 8,
          padding: 8,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          borderWidth: 1,
          borderColor: "#2A2A2A",
        }}
        activeOpacity={0.7}
        onPress={onToggleMenu}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_500Medium",
            fontSize: 12,
            color: "#FFFFFF",
          }}
        >
          LVL {selectedIncline}
        </Text>
        <ChevronDown
          size={16}
          color="#FC5200"
          style={{
            transform: [{ rotate: showMenu ? "180deg" : "0deg" }],
          }}
        />
      </TouchableOpacity>

      {showMenu && (
        <View
          style={{
            backgroundColor: "#1A1A1A",
            borderRadius: 8,
            marginTop: 8,
            padding: 4,
            maxHeight: 150,
            borderWidth: 1,
            borderColor: "#2A2A2A",
            position: "absolute",
            top: 40,
            left: 0,
            right: 0,
            zIndex: 1000,
          }}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {INCLINE_LEVELS.map((level) => (
              <TouchableOpacity
                key={level}
                style={{
                  padding: 8,
                  borderRadius: 6,
                  backgroundColor:
                    selectedIncline === level ? "#2A2A2A" : "transparent",
                }}
                onPress={() => onSelectIncline(level)}
              >
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_500Medium",
                    fontSize: 12,
                    color: selectedIncline === level ? "#FC5200" : "#FFFFFF",
                  }}
                >
                  LEVEL {level}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

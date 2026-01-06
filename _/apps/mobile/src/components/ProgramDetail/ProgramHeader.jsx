import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";

export function ProgramHeader({ programName, onBack, insets, isPreviewMode }) {
  return (
    <View
      style={{
        paddingTop: insets.top + 12,
        paddingHorizontal: 20,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#1F1F1F",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity onPress={onBack}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {isPreviewMode ? (
          <TouchableOpacity
            onPress={onBack}
            style={{ flex: 1, alignItems: "center" }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 16,
                color: "#FFFFFF",
                textAlign: "center",
                marginHorizontal: 12,
              }}
              numberOfLines={1}
            >
              {programName}
            </Text>
          </TouchableOpacity>
        ) : (
          <Text
            style={{
              fontFamily: "PlusJakartaSans_600SemiBold",
              fontSize: 16,
              color: "#FFFFFF",
              flex: 1,
              textAlign: "center",
              marginHorizontal: 12,
            }}
            numberOfLines={1}
          >
            {programName}
          </Text>
        )}

        <View style={{ width: 24 }} />
      </View>
    </View>
  );
}

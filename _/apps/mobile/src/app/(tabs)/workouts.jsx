import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useFocusEffect } from "@react-navigation/native";
import { Calendar } from "react-native-calendars";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react-native";
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from "@expo-google-fonts/plus-jakarta-sans";

export default function Workouts() {
  const insets = useSafeAreaInsets();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [workoutData, setWorkoutData] = useState({});
  const [markedDates, setMarkedDates] = useState({});
  const [loading, setLoading] = useState(false);
  const [calendarCollapsed, setCalendarCollapsed] = useState(false);
  const calendarHeight = useRef(new Animated.Value(1)).current;

  useFocusEffect(
    useCallback(() => {
      loadWorkouts();
    }, []),
  );

  const loadWorkouts = async () => {
    try {
      setLoading(true);
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 3);
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + 1);

      const response = await fetch(
        `/api/workouts/calendar?startDate=${startDate.toISOString().split("T")[0]}&endDate=${endDate.toISOString().split("T")[0]}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch workouts");
      }

      const data = await response.json();

      // Process workout data
      const workouts = {};
      const marked = {};

      data.workouts.forEach((day) => {
        workouts[day.date] = day;
        marked[day.date] = {
          marked: true,
          dotColor: "#FC5200",
        };
      });

      // Add selected date
      marked[selectedDate] = {
        ...marked[selectedDate],
        selected: true,
        selectedColor: "#FC5200",
      };

      setWorkoutData(workouts);
      setMarkedDates(marked);
    } catch (error) {
      console.error("Error loading workouts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDayPress = (day) => {
    const newMarked = { ...markedDates };

    // Remove previous selection
    Object.keys(newMarked).forEach((key) => {
      if (newMarked[key].selected) {
        newMarked[key] = {
          ...newMarked[key],
          selected: false,
        };
        delete newMarked[key].selectedColor;
      }
    });

    // Add new selection
    newMarked[day.dateString] = {
      ...newMarked[day.dateString],
      selected: true,
      selectedColor: "#FC5200",
    };

    setMarkedDates(newMarked);
    setSelectedDate(day.dateString);
  };

  const toggleCalendar = () => {
    const toValue = calendarCollapsed ? 1 : 0;
    Animated.timing(calendarHeight, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setCalendarCollapsed(!calendarCollapsed);
  };

  const collapseCalendar = () => {
    if (!calendarCollapsed) {
      Animated.timing(calendarHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
      setCalendarCollapsed(true);
    }
  };

  const selectedWorkout = workoutData[selectedDate];

  if (!fontsLoaded) {
    return null;
  }

  const animatedCalendarHeight = calendarHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 400],
  });

  return (
    <View style={{ flex: 1, backgroundColor: "#000000" }}>
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 20,
          paddingHorizontal: 24,
          paddingBottom: 16,
        }}
      >
        <Text
          style={{
            fontFamily: "PlusJakartaSans_700Bold",
            fontSize: 28,
            color: "#FFFFFF",
            textAlign: "center",
          }}
        >
          Workout History
        </Text>
      </View>

      {/* Collapse/Expand Button */}
      <TouchableOpacity
        onPress={toggleCalendar}
        style={{
          paddingHorizontal: 24,
          paddingVertical: 12,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {calendarCollapsed ? (
          <>
            <ChevronDown size={20} color="#FC5200" />
            <Text
              style={{
                fontFamily: "PlusJakartaSans_600SemiBold",
                fontSize: 14,
                color: "#FC5200",
              }}
            >
              Show Calendar
            </Text>
          </>
        ) : (
          <>
            <ChevronUp size={20} color="#999999" />
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 12,
                color: "#999999",
              }}
            >
              Tap to hide calendar
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* Calendar */}
      <Animated.View
        style={{
          paddingHorizontal: 16,
          marginBottom: calendarCollapsed ? 0 : 16,
          height: animatedCalendarHeight,
          overflow: "hidden",
        }}
      >
        <Calendar
          current={selectedDate}
          onDayPress={handleDayPress}
          markedDates={markedDates}
          enableSwipeMonths={true}
          renderArrow={(direction) =>
            direction === "left" ? (
              <ChevronLeft size={24} color="#FC5200" />
            ) : (
              <ChevronRight size={24} color="#FC5200" />
            )
          }
          theme={{
            calendarBackground: "#1A1A1A",
            textSectionTitleColor: "#999999",
            selectedDayBackgroundColor: "#FC5200",
            selectedDayTextColor: "#FFFFFF",
            todayTextColor: "#FC5200",
            dayTextColor: "#FFFFFF",
            textDisabledColor: "#444444",
            dotColor: "#FC5200",
            selectedDotColor: "#FFFFFF",
            arrowColor: "#FC5200",
            monthTextColor: "#FFFFFF",
            textDayFontFamily: "PlusJakartaSans_500Medium",
            textMonthFontFamily: "PlusJakartaSans_600SemiBold",
            textDayHeaderFontFamily: "PlusJakartaSans_500Medium",
            textDayFontSize: 14,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 12,
          }}
          style={{
            borderRadius: 16,
            padding: 8,
          }}
        />
      </Animated.View>

      {/* Workout Details */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {selectedWorkout ? (
          <TouchableOpacity activeOpacity={1} onPress={collapseCalendar}>
            {/* Hide Calendar Button */}
            {!calendarCollapsed && (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <ChevronUp size={20} color="#999999" />
                <Text
                  style={{
                    fontFamily: "PlusJakartaSans_500Medium",
                    fontSize: 12,
                    color: "#999999",
                  }}
                >
                  Tap to hide calendar
                </Text>
              </View>
            )}

            {/* Summary */}
            <View
              style={{
                backgroundColor: "#1A1A1A",
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: "#2A2A2A",
              }}
            >
              <Text
                style={{
                  fontFamily: "PlusJakartaSans_600SemiBold",
                  fontSize: 16,
                  color: "#999999",
                  marginBottom: 12,
                }}
              >
                Workout Summary
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-around",
                }}
              >
                <View style={{ alignItems: "center" }}>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_700Bold",
                      fontSize: 32,
                      color: "#FC5200",
                    }}
                  >
                    {selectedWorkout.exercises.length}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_500Medium",
                      fontSize: 12,
                      color: "#999999",
                    }}
                  >
                    Exercises
                  </Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_700Bold",
                      fontSize: 32,
                      color: "#FC5200",
                    }}
                  >
                    {selectedWorkout.totalSets}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_500Medium",
                      fontSize: 12,
                      color: "#999999",
                    }}
                  >
                    Sets
                  </Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_700Bold",
                      fontSize: 32,
                      color: "#FC5200",
                    }}
                  >
                    {selectedWorkout.totalReps}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_500Medium",
                      fontSize: 12,
                      color: "#999999",
                    }}
                  >
                    Reps
                  </Text>
                </View>
              </View>
            </View>

            {/* Exercise Details */}
            {selectedWorkout.exercises.map((exercise, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: "#1A1A1A",
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: "#2A2A2A",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_600SemiBold",
                      fontSize: 16,
                      color: "#FFFFFF",
                    }}
                  >
                    {exercise.exercise}
                  </Text>
                  <Text
                    style={{
                      fontFamily: "PlusJakartaSans_500Medium",
                      fontSize: 14,
                      color: "#FC5200",
                    }}
                  >
                    Level {exercise.incline}
                  </Text>
                </View>
                <View
                  style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}
                >
                  {exercise.sets.map((set, setIndex) => (
                    <View
                      key={setIndex}
                      style={{
                        backgroundColor: "#2A2A2A",
                        borderRadius: 8,
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: "PlusJakartaSans_500Medium",
                          fontSize: 12,
                          color: "#999999",
                        }}
                      >
                        Set {set.setNumber}:{" "}
                        <Text style={{ color: "#FFFFFF" }}>{set.reps}</Text>{" "}
                        reps
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </TouchableOpacity>
        ) : (
          <View
            style={{
              backgroundColor: "#1A1A1A",
              borderRadius: 16,
              padding: 32,
              alignItems: "center",
              borderWidth: 1,
              borderColor: "#2A2A2A",
            }}
          >
            <Text
              style={{
                fontFamily: "PlusJakartaSans_500Medium",
                fontSize: 16,
                color: "#999999",
                textAlign: "center",
              }}
            >
              No workout logged for this day
            </Text>
            <Text
              style={{
                fontFamily: "PlusJakartaSans_400Regular",
                fontSize: 14,
                color: "#666666",
                textAlign: "center",
                marginTop: 8,
              }}
            >
              Start tracking in the Tracker tab!
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

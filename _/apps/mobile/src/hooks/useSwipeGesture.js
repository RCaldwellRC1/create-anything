import { Dimensions } from "react-native";
import { Gesture } from "react-native-gesture-handler";
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  runOnJS,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function useSwipeGesture(
  showMuscleMap,
  setShowMuscleMap,
  showExerciseMenu,
  showInclineMenu,
) {
  const translateX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (!showExerciseMenu && !showInclineMenu) {
        if (showMuscleMap) {
          if (event.translationX > 0) {
            translateX.value = event.translationX;
          }
        } else {
          if (event.translationX < 0) {
            translateX.value = event.translationX;
          }
        }
      }
    })
    .onEnd((event) => {
      if (!showExerciseMenu && !showInclineMenu) {
        const threshold = SCREEN_WIDTH * 0.3;

        if (showMuscleMap) {
          if (event.translationX > threshold) {
            translateX.value = withSpring(0);
            runOnJS(setShowMuscleMap)(false);
          } else {
            translateX.value = withSpring(0);
          }
        } else {
          if (event.translationX < -threshold) {
            translateX.value = withSpring(0);
            runOnJS(setShowMuscleMap)(true);
          } else {
            translateX.value = withSpring(0);
          }
        }
      }
    });

  const trackerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = showMuscleMap
      ? interpolate(translateX.value, [0, SCREEN_WIDTH * 0.3], [0, 1])
      : interpolate(translateX.value, [-SCREEN_WIDTH * 0.3, 0], [0, 1]);

    return {
      transform: [
        {
          translateX: showMuscleMap
            ? translateX.value - SCREEN_WIDTH
            : translateX.value,
        },
      ],
      opacity: showMuscleMap ? opacity : 1,
    };
  });

  const muscleMapAnimatedStyle = useAnimatedStyle(() => {
    const opacity = showMuscleMap
      ? interpolate(translateX.value, [-SCREEN_WIDTH * 0.3, 0], [0, 1])
      : interpolate(translateX.value, [-SCREEN_WIDTH * 0.3, 0], [1, 0]);

    return {
      transform: [
        {
          translateX: showMuscleMap
            ? translateX.value
            : translateX.value + SCREEN_WIDTH,
        },
      ],
      opacity: showMuscleMap ? 1 : opacity,
    };
  });

  return {
    panGesture,
    trackerAnimatedStyle,
    muscleMapAnimatedStyle,
  };
}

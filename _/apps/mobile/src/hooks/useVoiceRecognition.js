import { useState, useEffect, useRef, useCallback } from "react";
import { Platform, Vibration } from "react-native";
import { Audio } from "expo-audio";

export function useVoiceRecognition({
  isTracking,
  workoutSessionActive,
  onRepDetected,
  onSetTimeout,
}) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const pauseTimer = useRef(null);
  const isTrackingRef = useRef(isTracking);
  const isListeningRef = useRef(isListening);
  const workoutSessionActiveRef = useRef(workoutSessionActive);

  // Keep refs in sync
  useEffect(() => {
    isTrackingRef.current = isTracking;
  }, [isTracking]);

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  useEffect(() => {
    workoutSessionActiveRef.current = workoutSessionActive;
  }, [workoutSessionActive]);

  const resetPauseTimer = useCallback(() => {
    if (pauseTimer.current) {
      clearTimeout(pauseTimer.current);
    }
    pauseTimer.current = setTimeout(() => {
      onSetTimeout();
      if (Platform.OS === "web" && "speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(
          "Set has ended due to delay",
        );
        window.speechSynthesis.speak(utterance);
      }
    }, 10000);
  }, [onSetTimeout]);

  const setupVoiceRecognition = useCallback(async () => {
    if (Platform.OS === "web") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event) => {
          // Only process reps if workout session is active
          if (!workoutSessionActiveRef.current) {
            return;
          }

          const last = event.results.length - 1;
          const text = event.results[last][0].transcript.toLowerCase().trim();

          const numberWords = {
            one: 1,
            two: 2,
            three: 3,
            four: 4,
            five: 5,
            six: 6,
            seven: 7,
            eight: 8,
            nine: 9,
            ten: 10,
            eleven: 11,
            twelve: 12,
            thirteen: 13,
            fourteen: 14,
            fifteen: 15,
            sixteen: 16,
            seventeen: 17,
            eighteen: 18,
            nineteen: 19,
            twenty: 20,
          };

          if (numberWords[text] || !isNaN(parseInt(text))) {
            Vibration.vibrate(10);
            onRepDetected();
            if (isTrackingRef.current) {
              resetPauseTimer();
            }
          }
        };

        recognitionRef.current.onerror = (event) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          if (isListeningRef.current && isTrackingRef.current) {
            try {
              recognitionRef.current?.start();
            } catch (error) {
              console.error("Error restarting recognition:", error);
            }
          }
        };
      }
    } else {
      try {
        await Audio.requestPermissionsAsync();
      } catch (error) {
        console.error("Error requesting audio permissions:", error);
      }
    }
  }, [onRepDetected, resetPauseTimer]);

  useEffect(() => {
    setupVoiceRecognition();
    return () => {
      if (pauseTimer.current) {
        clearTimeout(pauseTimer.current);
      }
      if (Platform.OS === "web" && recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (error) {
          console.error("Error stopping recognition:", error);
        }
      }
    };
  }, [setupVoiceRecognition]);

  const startVoiceRecognition = () => {
    if (Platform.OS === "web" && recognitionRef.current) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error("Error starting recognition:", error);
      }
    }
  };

  const stopVoiceRecognition = () => {
    if (Platform.OS === "web" && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
        setIsListening(false);
      } catch (error) {
        console.error("Error stopping recognition:", error);
      }
    }
  };

  return {
    isListening,
    startVoiceRecognition,
    stopVoiceRecognition,
    resetPauseTimer,
  };
}

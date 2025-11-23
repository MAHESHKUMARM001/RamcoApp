// IdleTimer.js
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { navigationRef } from "../ReusableComponent/NavigationService"; // we still use navigationRef

let idleTimerRef = null;

const showIdlePrompt = () => {
  Alert.alert(
    "Session Timeout",
    "Do you want to continue or logout?",
    [
      {
        text: "Logout",
        onPress: async () => {
          await AsyncStorage.clear();
          navigationRef.current?.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        },
        style: "destructive",
      },
      {
        text: "Continue",
        onPress: () => resetIdleTimer(),
        style: "default",
      },
    ]
  );
};

export const resetIdleTimer = () => {
  if (idleTimerRef) clearTimeout(idleTimerRef);
  idleTimerRef = setTimeout(() => {
    showIdlePrompt();
  },5 * 60 * 1000); // 5 minutes
};

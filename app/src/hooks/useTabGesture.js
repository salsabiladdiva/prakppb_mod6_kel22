import { useEffect, useRef } from "react";
import { useNavigation } from "@react-navigation/native";
import { PanGestureHandler, State } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from "react-native-reanimated";

/**
 * Hook untuk menangani swipe gesture pada bottom tab navigator
 * Memungkinkan navigasi antar tab dengan swipe kiri/kanan
 */
export const useTabGesture = () => {
  const navigation = useNavigation();
  const translationX = useSharedValue(0);
  const lastOffsetX = useRef(0);

  const handleGestureEvent = (event) => {
    translationX.value = event.nativeEvent.translationX;
  };

  const handleStateChange = (event) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX: x, velocityX } = event.nativeEvent;
      const swipeThreshold = 50;

      // Tentukan arah swipe
      if (x > swipeThreshold || velocityX > 500) {
        // Swipe ke kanan - navigasi ke tab sebelumnya
        runOnJS(navigation.goBack)();
      } else if (x < -swipeThreshold || velocityX < -500) {
        // Swipe ke kiri - navigasi ke tab berikutnya
        runOnJS(navigation.navigate)("Control");
      }

      // Reset animation
      translationX.value = withSpring(0);
    }
  };

  return {
    handleGestureEvent,
    handleStateChange,
    translationX,
  };
};

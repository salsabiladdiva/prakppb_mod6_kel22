import React from "react";
import { View } from "react-native";
import {
  PanGestureHandler,
  State,
  RectButton,
} from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";

/**
 * Component wrapper untuk menambahkan swipe gesture pada tab screens
 * Memungkinkan user swipe kiri/kanan untuk navigasi antar tab
 */
export const TabGestureWrapper = ({
  children,
  onSwipeLeft,
  onSwipeRight,
}) => {
  const navigation = useNavigation();

  const handleStateChange = (event) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX, velocityX } = event.nativeEvent;
      const swipeThreshold = 40;
      const minVelocity = 300;

      // Swipe ke kanan (previous tab)
      if (
        (translationX > swipeThreshold && velocityX > -minVelocity) ||
        velocityX > minVelocity
      ) {
        if (onSwipeRight) {
          onSwipeRight();
        } else {
          navigation.goBack?.();
        }
      }
      // Swipe ke kiri (next tab)
      else if (
        (translationX < -swipeThreshold && velocityX < minVelocity) ||
        velocityX < -minVelocity
      ) {
        if (onSwipeLeft) {
          onSwipeLeft();
        }
      }
    }
  };

  return (
    <PanGestureHandler
      onHandlerStateChange={handleStateChange}
      activeOffsetX={[-10, 10]}
      failOffsetY={[-5, 5]}
    >
      <View style={{ flex: 1 }}>{children}</View>
    </PanGestureHandler>
  );
};

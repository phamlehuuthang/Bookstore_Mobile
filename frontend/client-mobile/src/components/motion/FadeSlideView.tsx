import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { EASE_OUT, MOTION_DURATION, SPRING_GENTLE } from '@/theme/motion';

interface FadeSlideViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  offsetY?: number;
  initialScale?: number;
  duration?: number;
  useSpringScale?: boolean;
}

/**
 * Khối xuất hiện êm bằng translateY + opacity (và tùy chọn scale nhẹ 0.9 -> 1, không bao giờ từ 0).
 */
export function FadeSlideView({
  children,
  style,
  offsetY = 10,
  initialScale = 1,
  duration = MOTION_DURATION.enter,
  useSpringScale = false,
}: FadeSlideViewProps) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : offsetY);
  const scale = useSharedValue(reducedMotion ? 1 : initialScale);

  useEffect(() => {
    opacity.value = withTiming(1, { duration, easing: EASE_OUT });
    if (!reducedMotion) {
      translateY.value = withTiming(0, { duration, easing: EASE_OUT });
      if (initialScale !== 1) {
        scale.value = useSpringScale
          ? withSpring(1, SPRING_GENTLE)
          : withTiming(1, { duration, easing: EASE_OUT });
      }
    }
  }, [duration, initialScale, opacity, reducedMotion, scale, translateY, useSpringScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}

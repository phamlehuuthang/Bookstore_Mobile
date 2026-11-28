import React from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { EASE_OUT, HapticKind, MOTION_DURATION, triggerHaptic } from '@/theme/motion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ScalePressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  pressedScale?: number;
  haptic?: HapticKind;
}

/**
 * Nút/Thẻ có độ lún vật lý mượt trên UI thread (scale 0.97 trong 110ms ease-out).
 * Dùng Animated.createAnimatedComponent(Pressable) trực tiếp để giữ nguyên 100% bố cục flex/width.
 */
export function ScalePressable({
  children,
  style,
  pressedScale = 0.97,
  haptic,
  disabled,
  onPressIn,
  onPressOut,
  onPress,
  ...rest
}: ScalePressableProps) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      style={[style, animatedStyle]}
      onPressIn={(e) => {
        if (!disabled) {
          if (reducedMotion) {
            opacity.value = withTiming(0.86, { duration: MOTION_DURATION.press, easing: EASE_OUT });
          } else {
            scale.value = withTiming(pressedScale, {
              duration: MOTION_DURATION.press,
              easing: EASE_OUT,
            });
            opacity.value = withTiming(0.94, { duration: MOTION_DURATION.press, easing: EASE_OUT });
          }
        }
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.value = withTiming(1, { duration: MOTION_DURATION.press, easing: EASE_OUT });
        opacity.value = withTiming(1, { duration: MOTION_DURATION.press, easing: EASE_OUT });
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (haptic && !disabled) {
          triggerHaptic(haptic);
        }
        onPress?.(e);
      }}
    >
      {children}
    </AnimatedPressable>
  );
}

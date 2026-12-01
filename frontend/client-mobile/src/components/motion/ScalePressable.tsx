import React, { useRef } from 'react';
import { Animated, Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';
import {
  EASE_OUT,
  HapticKind,
  MOTION_DURATION,
  USE_NATIVE_DRIVER,
  triggerHaptic,
} from '@/theme/motion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ScalePressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  pressedScale?: number;
  haptic?: HapticKind;
}

/**
 * Nút/Thẻ có độ lún vật lý mượt 60fps trên native driver (scale 0.97 trong 110ms ease-out).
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
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      style={[
        style,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
      onPressIn={(e) => {
        if (!disabled) {
          Animated.parallel([
            Animated.timing(scale, {
              toValue: pressedScale,
              duration: MOTION_DURATION.press,
              easing: EASE_OUT,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
            Animated.timing(opacity, {
              toValue: 0.94,
              duration: MOTION_DURATION.press,
              easing: EASE_OUT,
              useNativeDriver: USE_NATIVE_DRIVER,
            }),
          ]).start();
        }
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        Animated.parallel([
          Animated.timing(scale, {
            toValue: 1,
            duration: MOTION_DURATION.press,
            easing: EASE_OUT,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: MOTION_DURATION.press,
            easing: EASE_OUT,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]).start();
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

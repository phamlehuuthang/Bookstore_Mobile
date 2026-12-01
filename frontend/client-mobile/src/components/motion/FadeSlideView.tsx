import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { EASE_OUT, MOTION_DURATION, USE_NATIVE_DRIVER, springTo } from '@/theme/motion';

interface FadeSlideViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  offsetY?: number;
  initialScale?: number;
  duration?: number;
  useSpringScale?: boolean;
}

/**
 * Khối xuất hiện êm bằng translateY + opacity (và tùy chọn scale nhẹ 0.88 -> 1, không bao giờ từ 0).
 */
export function FadeSlideView({
  children,
  style,
  offsetY = 10,
  initialScale = 1,
  duration = MOTION_DURATION.enter,
  useSpringScale = false,
}: FadeSlideViewProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(offsetY)).current;
  const scale = useRef(new Animated.Value(initialScale)).current;

  useEffect(() => {
    const anims: Animated.CompositeAnimation[] = [
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        easing: EASE_OUT,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        easing: EASE_OUT,
        useNativeDriver: USE_NATIVE_DRIVER,
      }),
    ];
    if (initialScale !== 1) {
      anims.push(
        useSpringScale
          ? springTo(scale, 1, 18, 6)
          : Animated.timing(scale, {
              toValue: 1,
              duration,
              easing: EASE_OUT,
              useNativeDriver: USE_NATIVE_DRIVER,
            })
      );
    }
    Animated.parallel(anims).start();
  }, [duration, initialScale, opacity, scale, translateY, useSpringScale]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

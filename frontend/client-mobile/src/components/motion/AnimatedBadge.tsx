import React, { useEffect, useRef } from 'react';
import { StyleProp, Text, TextStyle, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { SPRING_SNAPPY } from '@/theme/motion';

interface AnimatedBadgeProps {
  count: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Chấm số giỏ hàng / thông báo tự bật nảy nhẹ khi số lượng thay đổi.
 */
export function AnimatedBadge({ count, style, textStyle }: AnimatedBadgeProps) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const prevCountRef = useRef(count);

  useEffect(() => {
    if (count > 0 && count !== prevCountRef.current && !reducedMotion) {
      scale.value = withSequence(
        withSpring(1.3, SPRING_SNAPPY),
        withSpring(1, SPRING_SNAPPY)
      );
    }
    prevCountRef.current = count;
  }, [count, reducedMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (count <= 0) return null;

  return (
    <Animated.View style={[style, animatedStyle]}>
      <Text style={textStyle}>{count > 99 ? '99+' : count}</Text>
    </Animated.View>
  );
}

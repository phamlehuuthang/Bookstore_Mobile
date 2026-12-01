import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, Text, TextStyle, ViewStyle } from 'react-native';
import { springTo } from '@/theme/motion';

interface AnimatedBadgeProps {
  count: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Chấm số giỏ hàng / thông báo tự bật nảy nhẹ khi số lượng thay đổi.
 */
export function AnimatedBadge({ count, style, textStyle }: AnimatedBadgeProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const prevCountRef = useRef(count);

  useEffect(() => {
    if (count > 0 && count !== prevCountRef.current) {
      Animated.sequence([springTo(scale, 1.3, 28, 8), springTo(scale, 1, 22, 5)]).start();
    }
    prevCountRef.current = count;
  }, [count, scale]);

  if (count <= 0) return null;

  return (
    <Animated.View style={[style, { transform: [{ scale }] }]}>
      <Text style={textStyle}>{count > 99 ? '99+' : count}</Text>
    </Animated.View>
  );
}

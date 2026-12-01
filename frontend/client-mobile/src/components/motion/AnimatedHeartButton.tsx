import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/theme/colors';
import { EASE_OUT, USE_NATIVE_DRIVER, springTo, triggerHaptic } from '@/theme/motion';

interface AnimatedHeartButtonProps {
  isLiked: boolean;
  onPress: () => void | Promise<void>;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Nút thả tim Yêu thích có hiệu ứng nảy nhịp lò xo nhẹ + rung Haptic.
 */
export function AnimatedHeartButton({
  isLiked,
  onPress,
  size = 22,
  style,
}: AnimatedHeartButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const prevLikedRef = useRef(isLiked);

  useEffect(() => {
    if (isLiked && !prevLikedRef.current) {
      Animated.sequence([springTo(scale, 1.25, 28, 8), springTo(scale, 1, 22, 5)]).start();
    }
    prevLikedRef.current = isLiked;
  }, [isLiked, scale]);

  return (
    <Pressable
      onPress={() => {
        triggerHaptic('light');
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 0.88,
            duration: 65,
            easing: EASE_OUT,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          springTo(scale, 1.22, 28, 8),
          springTo(scale, 1, 22, 5),
        ]).start();
        void onPress();
      }}
      hitSlop={10}
      style={style}
      accessibilityLabel={isLiked ? 'Bỏ yêu thích sách' : 'Thêm vào sách yêu thích'}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={size}
          color={isLiked ? colors.danger : colors.textSecondary}
        />
      </Animated.View>
    </Pressable>
  );
}

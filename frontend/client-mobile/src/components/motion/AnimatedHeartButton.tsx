import React, { useEffect, useRef } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '@/theme/colors';
import { EASE_OUT, MOTION_DURATION, SPRING_SNAPPY, triggerHaptic } from '@/theme/motion';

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
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const prevLikedRef = useRef(isLiked);

  useEffect(() => {
    if (isLiked && !prevLikedRef.current && !reducedMotion) {
      scale.value = withSequence(
        withSpring(1.26, SPRING_SNAPPY),
        withSpring(1, SPRING_SNAPPY)
      );
    }
    prevLikedRef.current = isLiked;
  }, [isLiked, reducedMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={() => {
        triggerHaptic('light');
        if (!reducedMotion) {
          scale.value = withSequence(
            withTiming(0.88, { duration: 70, easing: EASE_OUT }),
            withSpring(1.24, SPRING_SNAPPY),
            withSpring(1, SPRING_SNAPPY)
          );
        }
        void onPress();
      }}
      hitSlop={10}
      style={style}
      accessibilityLabel={isLiked ? 'Bỏ yêu thích sách' : 'Thêm vào sách yêu thích'}
    >
      <Animated.View style={animatedStyle}>
        <Ionicons
          name={isLiked ? 'heart' : 'heart-outline'}
          size={size}
          color={isLiked ? colors.danger : colors.textSecondary}
        />
      </Animated.View>
    </Pressable>
  );
}

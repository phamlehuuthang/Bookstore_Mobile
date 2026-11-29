import { Platform } from 'react-native';
import { Easing } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

/**
 * Thông số chuyển động chuẩn theo expo-animation (UI-thread Reanimated, không vượt quá 300ms).
 */
export const MOTION_DURATION = {
  press: 110,
  toggle: 160,
  enter: 200,
  skeletonPulse: 900,
} as const;

export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

export const SPRING_GENTLE = {
  duration: 320,
  dampingRatio: 0.88,
} as const;

export const SPRING_SNAPPY = {
  duration: 240,
  dampingRatio: 0.72,
} as const;

export type HapticKind = 'light' | 'medium' | 'selection' | 'success' | 'error';

/**
 * Kích hoạt rung phản hồi nhẹ (Haptics) trên thiết bị di động thật.
 * Tự động bỏ qua trên Web hoặc máy không hỗ trợ để tránh lỗi runtime.
 */
export function triggerHaptic(kind: HapticKind = 'light'): void {
  if (Platform.OS === 'web') return;
  try {
    if (kind === 'selection') {
      void Haptics.selectionAsync();
    } else if (kind === 'medium') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (kind === 'success') {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (kind === 'error') {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  } catch {
    // Bỏ qua nếu thiết bị không có bộ rung Haptics
  }
}

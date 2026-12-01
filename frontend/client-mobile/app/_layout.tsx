import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '@/hooks/useAuth';
import { CartProvider } from '@/hooks/useCart';
import { AiChatProvider } from '@/hooks/useAiChat';
import { FloatingAiChatbot } from '@/features/ai-chatbot/FloatingAiChatbot';
import { colors } from '@/theme/colors';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
      errorMessage: error instanceof Error ? error.message : String(error),
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            backgroundColor: colors.background,
            gap: 12,
          }}
        >
          <Ionicons name="alert-circle-outline" size={44} color={colors.danger} />
          <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textPrimary }}>
            Ứng dụng gặp sự cố hiển thị
          </Text>
          <Text style={{ fontSize: 13, color: colors.textSecondary, textAlign: 'center' }}>
            {this.state.errorMessage || 'Vui lòng thử tải lại ứng dụng.'}
          </Text>
          <Pressable
            onPress={() => this.setState({ hasError: false, errorMessage: '' })}
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 8,
              backgroundColor: colors.primary,
            }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '700' }}>Thử lại</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function RootLayout() {
  const router = useRouter();

  const renderBackButton = () => (
    <Pressable
      onPress={() => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace('/(tabs)');
        }
      }}
      hitSlop={10}
      style={{
        marginRight: 10,
        padding: 4,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      accessibilityLabel="Quay lại"
    >
      <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
    </Pressable>
  );

  return (
    <AppErrorBoundary>
      <SafeAreaProvider>
        <AuthProvider>
          <CartProvider>
            <AiChatProvider>
              <View style={{ flex: 1, backgroundColor: colors.background }}>
                <StatusBar style="dark" />
                <Stack
                  screenOptions={{
                    headerStyle: { backgroundColor: colors.surface },
                    headerTintColor: colors.textPrimary,
                    headerTitleStyle: { fontWeight: '700', fontSize: 15.5 },
                    headerShadowVisible: false,
                    contentStyle: { backgroundColor: colors.background },
                  }}
                >
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen
                    name="book/[id]"
                    options={{
                      title: 'Chi tiết sách',
                      headerLeft: renderBackButton,
                    }}
                  />
                  <Stack.Screen
                    name="cart"
                    options={{
                      title: 'Giỏ hàng của bạn',
                      headerLeft: renderBackButton,
                    }}
                  />
                  <Stack.Screen
                    name="checkout"
                    options={{
                      title: 'Thanh toán & Đặt hàng',
                      headerLeft: renderBackButton,
                    }}
                  />
                </Stack>

                {/* GLOBAL FLOATING SUPPORT CHAT WIDGET & MODAL SHEET */}
                <FloatingAiChatbot />
              </View>
            </AiChatProvider>
          </CartProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </AppErrorBoundary>
  );
}

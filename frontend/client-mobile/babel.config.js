module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Bắt buộc khai báo tường minh trong monorepo để Metro luôn biên dịch worklet của Reanimated trên Android APK
    plugins: ['react-native-reanimated/plugin'],
  };
};

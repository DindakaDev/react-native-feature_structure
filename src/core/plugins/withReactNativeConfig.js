const { withAppBuildGradle } = require('@expo/config-plugins');

/**
 * Expo Config Plugin to add react-native-config support to Android build.gradle
 */
const withReactNativeConfig = (config) => {
  return withAppBuildGradle(config, (config) => {
    const dotenvLine = "apply from: project(':react-native-config').projectDir.getPath() + \"/dotenv.gradle\"";
    if (!config.modResults.contents.includes(dotenvLine)) {
      config.modResults.contents += `\n${dotenvLine}\n`;
    }
    return config;
  });
};

module.exports = withReactNativeConfig;

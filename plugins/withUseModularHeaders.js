const { withPodfile } = require('@expo/config-plugins');

module.exports = (config) => {
  return withPodfile(config, (config) => {
    const platformRegex = /platform :ios, .*$/;
    const newCode = "use_modular_headers!";

    const contents = config.modResults.contents;

    if (!contents.includes(newCode)) {
      config.modResults.contents = contents.replace(
        platformRegex,
        `$&
${newCode}` // $& inserts the matched string (the platform line)
      );
    }
    return config;
  });
};

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.blacklistRE = /\.(test|spec)\.[jt]sx?$/;

module.exports = config;

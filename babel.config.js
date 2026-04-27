module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['.'],
        alias: {
          '@/api': './src/api',
          '@/components': './src/components',
          '@/features': './src/features',
          '@/navigation': './src/navigation',
          '@/theme': './src/theme',
          '@/utils': './src/utils',
          '@/constants': './src/constants',
        },
        extensions: [
          '.ios.ts',
          '.android.ts',
          '.ts',
          '.ios.tsx',
          '.android.tsx',
          '.tsx',
          '.js',
          '.jsx',
          '.json',
        ],
      },
    ],
  ],
};

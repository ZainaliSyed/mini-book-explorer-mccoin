module.exports = {
  root: true,
  extends: ['@react-native', 'plugin:import/recommended', 'plugin:import/typescript'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  plugins: ['@typescript-eslint', 'import'],
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
      'babel-module': {
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
      },
      node: {
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
      },
    },
    'import/parsers': {
      '@typescript-eslint/parser': ['.ts', '.tsx'],
    },
  },
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-unused-vars': [
      'error',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    '@typescript-eslint/consistent-type-imports': [
      'error',
      { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
    ],
    'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
    'no-void': 'off',
    // The styles-factory pattern (useMemo(() => createStyles(theme), ...))
    // breaks this rule's static analysis: every style ends up looking unused
    // because the factory call is not a literal `StyleSheet.create` at the
    // top level of the module. We rely on TypeScript + manual review instead.
    'react-native/no-unused-styles': 'off',
    'react-native/no-inline-styles': 'warn',
    'react/react-in-jsx-scope': 'off',
    'eslint-comments/no-unused-disable': 'off',
    'import/no-unresolved': 'error',
    'import/order': [
      'error',
      {
        groups: [['builtin', 'external'], 'internal', ['parent', 'sibling', 'index'], 'type'],
        pathGroups: [{ pattern: '@/**', group: 'internal' }],
        distinctGroup: false,
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
        warnOnUnassignedImports: true,
      },
    ],
    'import/no-default-export': 'off',
  },
  overrides: [
    {
      files: ['*.test.ts', '*.test.tsx'],
      env: { jest: true },
    },
  ],
  ignorePatterns: [
    'node_modules/',
    'android/',
    'ios/',
    'vendor/',
    'coverage/',
    'metro.config.js',
    'jest.config.js',
    'babel.config.js',
    '.eslintrc.js',
    '.prettierrc.js',
  ],
};

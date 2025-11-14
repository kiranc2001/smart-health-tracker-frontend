module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    '@vitejs/eslint-config-react',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  settings: {
    react: {
      version: '18.2',
    },
  },
  rules: {
    'react-hooks/exhaustive-deps': 'warn',
    'react-refresh/only-export-components': 'off',  // For contexts
  },
}
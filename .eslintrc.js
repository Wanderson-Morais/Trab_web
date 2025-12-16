module.exports = {
  env: {
    node: true,
    es2021: true,
    jest: true
  },
  extends: ['airbnb-base', 'plugin:prettier/recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  rules: {
    'no-console': 'off',
    'comma-dangle': ['error', 'never'],
    'consistent-return': 'off',
    'no-underscore-dangle': 'off',
    'func-names': 'off',
    'prefer-arrow-callback': 'off',
    'prettier/prettier': 'error'
  }
};

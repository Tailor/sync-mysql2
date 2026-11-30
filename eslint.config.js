'use strict';

const globals = require('globals');

module.exports = [
  {
    files: ['lib/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {...globals.node, ...globals.jest},
    },
  },
];

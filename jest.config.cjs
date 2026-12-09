module.exports = {
  testEnvironment: 'jsdom',

  collectCoverage: true,

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest'
  },

  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/styleMock.cjs'
  },

  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js']
};
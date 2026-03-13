export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  globals: {
    'ts-jest': {
      useESM: true,
      tsconfig: './tsconfig.test.json',
    },
  },
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@components$': '<rootDir>/src/components/index.ts',
    '^@types$': '<rootDir>/src/types/index.ts',
    '^@types/(.*)$': '<rootDir>/src/types/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
    '^@pages/(.*)$': '<rootDir>/src/pages/$1',
    '^@fetch/(.*)$': '<rootDir>/src/fetch/$1',
    '^@handlers/(.*)$': '<rootDir>/src/handlers/$1',
    '^../../../src/enviroment$': '<rootDir>/src/enviroment.ts',
    '^../../../src/style/grid.css$': 'identity-obj-proxy',
    '^../../../src/components/(.*)$': '<rootDir>/src/components/$1',
    '^../../../src/components$': '<rootDir>/src/components/index.ts',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  resolver: undefined,
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  testMatch: [
    '**/*.(test|spec).(ts|tsx|js)',
    '**/tests/**/*.(ts|tsx|js)',
  ],
  modulePaths: ['<rootDir>/src'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/main.tsx',
    '!src/vite-env.d.ts',
  ],
};
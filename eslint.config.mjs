import recommendedIncremental from 'eslint-config-agent/recommended-incremental'

export default [
  { ignores: ['node_modules/**', 'dist/**', '.astro/**', 'test-results/**', 'playwright-report/**'] },
  ...recommendedIncremental,
]

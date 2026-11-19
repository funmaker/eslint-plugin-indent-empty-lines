import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    entry: ['./src/index.ts'],
    format: "cjs",
    dts: false,
  }, {
    entry: ['./src/index.ts'],
    format: "esm",
    unbundle: true,
    dts: {
      sourcemap: true,
    },
  }
])

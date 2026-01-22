import type { ConfigObject } from "@eslint/core";
import plugin from "../plugin.ts";

export default {
  plugins: {
    "indent-empty-lines": plugin,
  },
  rules: {
    "indent-empty-lines/indent-empty-lines": ["warn", 2],
  },
} satisfies ConfigObject;

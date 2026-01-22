import type { Plugin } from "@eslint/core";
import { name, version } from "../package.json" with { type: 'json' };
import indentEmptyLines from "./rules/indent-empty-lines.ts";

export default {
  meta: {
    name,
    version,
  },
  rules: {
    "indent-empty-lines": indentEmptyLines,
  },
} satisfies Plugin;

import type { ConfigObject } from "@eslint/core";
import { fileURLToPath } from "node:url";
import { defineConfig } from "eslint/config";
import globals from "globals";
import jsPlugin from "@eslint/js";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import { includeIgnoreFile } from "@eslint/compat";
import indentEmptyLinesPlugin from "./src";

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

export default defineConfig([
  jsPlugin.configs.recommended,
  tsPlugin.configs["flat/recommended"] as ConfigObject, // TODO: Why?
  indentEmptyLinesPlugin.configs.recommended,
  includeIgnoreFile(gitignorePath, "Imported .gitignore patterns"),
  {
    languageOptions: {
      globals: {
        ...globals.node,
        __: false,
      },
      parser: tsParser,
      ecmaVersion: 2018,
      sourceType: "module",
    },
  },
]);

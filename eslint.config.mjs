import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    // Generated types still pass tsc, build, and exact generation checks.
    ignores: [
      "dist/**",
      "node_modules/**",
      "src/schema.ts",
      "src/session-stream-schema.ts",
      "src/resources/generated.ts",
      "src/public-models.ts",
      ".npm-cache/**",
      ".tmp/**",
      "contract/**",
    ],
  },
  {
    files: ["**/*.{js,mjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.ts"],
    extends: [tseslint.configs.recommended],
  },
);

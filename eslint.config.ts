import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import pluginQuery from "@tanstack/eslint-plugin-query";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  eslint.configs.recommended,
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  ...pluginQuery.configs["flat/recommended"],
  {
    extends: ["plugin:react-hooks/recommended"],
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/no-children-prop": "off",
      "react-refresh/only-export-components": "warn",
    },
  },
  eslintConfigPrettier,
]);

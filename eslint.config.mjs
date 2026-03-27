import js from "@eslint/js"
import tseslint from "typescript-eslint"
import next from "@next/eslint-plugin-next"

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      "@next/next": next,
    },
    rules: {
      ...next.configs.recommended.rules,
      "no-console": "warn",
      "prefer-const": "error",
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
  {
    ignores: [".next/**", "node_modules/**"],
  }
)

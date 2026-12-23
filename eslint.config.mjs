import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    files: ["src/domain/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["react", "react-dom", "react/*", "next", "next/*"],
              message: "src/domain is plain TypeScript with no framework code.",
            },
            {
              regex: "(^@/|/)(app|ui|server)(/|$)",
              message: "src/domain can't depend on app, ui or server.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".sdlc/**",
    "coverage/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

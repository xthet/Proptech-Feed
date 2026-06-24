import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import pluginQuery from "@tanstack/eslint-plugin-query"

export default tseslint.config(
	// Generated + build output: never lint these.
	{ ignores: ["dist", "src/routeTree.gen.ts"] },
	{
		files: ["**/*.{ts,tsx}"],
		extends: [
			js.configs.recommended,
			...tseslint.configs.recommended,
			...pluginQuery.configs["flat/recommended"],
		],
		languageOptions: {
			ecmaVersion: 2024,
			globals: globals.browser,
		},
		plugins: {
			// Registered explicitly so the rules below resolve under ESLint 10's
			// flat-config validation (the plugin's bundled wrapper uses a legacy shape).
			"react-hooks": reactHooks,
			"react-refresh": reactRefresh,
		},
		rules: {
			...reactHooks.configs["recommended-latest"].rules,
			"@typescript-eslint/no-unused-vars": "warn",
			"react-refresh/only-export-components": [
				"warn",
				{ allowConstantExport: true },
			],
		},
	},
	{
		// TanStack route files export a `Route` object alongside the component
		// by design; the react-refresh rule would false-positive here.
		files: ["src/routes/**/*.{ts,tsx}"],
		rules: { "react-refresh/only-export-components": "off" },
	},
)

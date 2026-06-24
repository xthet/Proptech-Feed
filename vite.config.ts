import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import viteReact from "@vitejs/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import tailwindcss from "@tailwindcss/vite"
import Unfonts from "unplugin-fonts/vite"

export default defineConfig({
	plugins: [
		tanstackRouter(),
		viteReact(),
		tailwindcss(),
		Unfonts({
			custom: {
				families: [
					{
						name: "Open Runde",
						src: "./src/assets/fonts/OpenRunde/*.woff2",
						local: "Open Runde",
						fallback: { category: "sans-serif" },
					},
				],
				display: "swap",
				preload: true,
			},
		}),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
})

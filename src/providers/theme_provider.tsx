import React, { createContext, useContext, useEffect, useState } from "react"

export type Theme = "dark" | "light" | "system"

interface ThemeProviderProps {
	children: React.ReactNode
	defaultTheme?: Theme
	storageKey?: string
}

interface ThemeProviderState {
	theme: Theme
	setTheme: (theme: Theme) => void
	resolvedTheme: Theme
}

const ThemeProviderContext = createContext<ThemeProviderState | undefined>(
	undefined,
)

export function ThemeProvider({
	children,
	defaultTheme = "system",
	storageKey = "ui-theme",
	...props
}: ThemeProviderProps) {
	const [theme, setTheme] = useState<Theme>(
		() => (localStorage.getItem(storageKey) as Theme) || defaultTheme,
	)
	const [resolvedTheme, setResolvedTheme] = useState<Theme>("dark")

	useEffect(() => {
		const handleStorage = (e: StorageEvent) => {
			if (e.key === storageKey && e.newValue) {
				setTheme(e.newValue as Theme)
			}
		}
		window.addEventListener("storage", handleStorage)
		return () => window.removeEventListener("storage", handleStorage)
	}, [storageKey])

	useEffect(() => {
		const root = window.document.documentElement

		const applyTheme = () => {
			root.classList.remove("light", "dark")

			if (theme === "system") {
				const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
					.matches
					? "dark"
					: "light"
				setResolvedTheme(systemTheme)
				root.classList.add(systemTheme)
			} else {
				setResolvedTheme(theme)
				root.classList.add(theme)
			}
		}

		applyTheme()

		// Listen for system-level changes while the app is open
		if (theme === "system") {
			const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

			const handleChange = () => applyTheme()
			mediaQuery.addEventListener("change", handleChange)

			return () => mediaQuery.removeEventListener("change", handleChange)
		}
	}, [theme])

	const value = {
		theme,
		setTheme: (theme: Theme) => {
			localStorage.setItem(storageKey, theme)
			setTheme(theme)
		},
		resolvedTheme,
	}

	return (
		<ThemeProviderContext.Provider {...props} value={value}>
			{children}
		</ThemeProviderContext.Provider>
	)
}

export const useTheme = () => {
	const context = useContext(ThemeProviderContext)
	if (context === undefined)
		throw new Error("useTheme must be used within a ThemeProvider")
	return context
}

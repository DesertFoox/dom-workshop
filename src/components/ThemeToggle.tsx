import { useWorkshopStore } from "./Store";

export function ThemeToggle() {
	const theme = useWorkshopStore((s) => s.theme);
	const toggleTheme = useWorkshopStore((s) => s.toggleTheme);

	return (
		<button
			onClick={toggleTheme}
			className="fixed top-6 right-6 kbd"
			aria-label="Toggle theme"
		>
			{theme === "dark" ? "🌙 Dark" : "☀️ Light"}
		</button>
	);
}


import { Navigation } from "./components/Navigation";
import { ThemeToggle } from "./components/ThemeToggle";
import { useEffect } from "react";
import { useWorkshopStore } from "./components/Store";
import { slides } from "./slides";
import { DataSlide } from "./components/DataSlide";

export default function App() {
	const setMaxSlides = useWorkshopStore((s) => s.setMaxSlides);
    useEffect(() => {
        setMaxSlides(slides.length);
    }, [setMaxSlides]);
	return (
		<div>
			<ThemeToggle />
            {slides.map((s, i) => (
                <DataSlide key={i} data={s} index={ i} />
            ))}
			<Navigation />
		</div>
	);
}

import { useEffect } from "react";
import { useWorkshopStore } from "./Store";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function Navigation() {
	const { slideIndex, setSlideIndex, maxSlides } = useWorkshopStore();

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === "ArrowRight") setSlideIndex(Math.min(slideIndex + 1, maxSlides - 1));
			if (e.key === "ArrowLeft") setSlideIndex(Math.max(slideIndex - 1, 0));
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [slideIndex, setSlideIndex, maxSlides]);

    return (
        <div className="fixed bottom-6 inset-x-0 flex items-center justify-center gap-3">
            <button
                onClick={() => setSlideIndex(Math.max(slideIndex - 1, 0))}
                className="kbd inline-flex items-center gap-1"
            >
                <ArrowLeft size={14} /> Prev
            </button>
            <div className="text-sm text-zinc-400">
                {slideIndex + 1} / {maxSlides}
            </div>
            <button
                onClick={() => setSlideIndex(Math.min(slideIndex + 1, maxSlides - 1))}
                className="kbd inline-flex items-center gap-1"
            >
                Next <ArrowRight size={14} />
            </button>
        </div>
    );
}

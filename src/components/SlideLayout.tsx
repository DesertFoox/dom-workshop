import type { ReactNode } from "react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkshopStore } from "./Store";

interface SlideLayoutProps {
	index: number;
	children: ReactNode;
}

export function SlideLayout({ index, children }: SlideLayoutProps) {
	const active = useWorkshopStore((s) => s.slideIndex);
	const theme = useWorkshopStore((s) => s.theme);
	const isActive = active === index;

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
	}, [theme]);

	return (
		<AnimatePresence mode="wait">
			{isActive && (
				<motion.section
					key={index}
					className="slide"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.4 }}
				>
					<div className="slide-inner">
						{/* top-right logo overlay */}
						<div className="absolute bottom-4 right-4 pointer-events-none select-none">
							<img
								src="/logo.svg"
								alt="Codehalic Logo"
								className="h-10 w-auto opacity-90 "
							/>
						</div>
						{children}
					</div>
				</motion.section>
			)}
		</AnimatePresence>
	);
}

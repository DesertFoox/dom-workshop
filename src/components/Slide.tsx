import { motion } from "framer-motion";

interface SlideProps {
	children: React.ReactNode;
	index: number;
}

export function Slide({ children }: SlideProps) {
	return (
		<motion.section
			className="slide"
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -16 }}
			transition={{ duration: 0.35 }}
		>
			<div className="slide-inner">
				{children}
				<div className="text-xs text-zinc-500 mt-6">Press → to continue</div>
			</div>
		</motion.section>
	);
}




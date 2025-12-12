import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CodeBlock } from "./CodeBlock";

interface CodeExampleProps {
	label?: string;
	jsCode: string;
	structure: string;
	output?: React.ReactNode;
	live?: boolean;
}

export function CodeExample({ label, jsCode, structure, output, live }: CodeExampleProps) {
	const [tab, setTab] = useState<"code" | "structure">("code");

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<div className="text-sm text-zinc-400">{label}</div>
				<div className="inline-flex rounded-md overflow-hidden border border-zinc-700">
					<button
						className={`px-3 py-1.5 text-sm ${tab === "code" ? "bg-zinc-800 text-white" : "bg-zinc-900 text-zinc-300"}`}
						onClick={() => setTab("code")}
					>
						Code
					</button>
					<button
						className={`px-3 py-1.5 text-sm border-l border-zinc-700 ${tab === "structure" ? "bg-zinc-800 text-white" : "bg-zinc-900 text-zinc-300"}`}
						onClick={() => setTab("structure")}
					>
						Structure
					</button>
				</div>
			</div>
			<AnimatePresence mode="wait">
				{tab === "code" ? (
					<motion.div
						key="code"
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.2 }}
					>
						<CodeBlock language="javascript" code={jsCode} livable={live} />
					</motion.div>
				) : (
					<motion.div
						key="structure"
						initial={{ opacity: 0, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -8 }}
						transition={{ duration: 0.2 }}
					>
						<CodeBlock language="javascript" code={structure} livable={live} />
					</motion.div>
				)}
			</AnimatePresence>
			{output && <div className="mt-2">{output}</div>}
		</div>
	);
}




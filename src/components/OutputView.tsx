interface OutputViewProps {
	title?: string;
	children: React.ReactNode;
}

export function OutputView({ title = "Output", children }: OutputViewProps) {
	return (
		<div className="rounded-lg border border-emerald-600/30 bg-emerald-900/10 p-3">
			<div className="text-emerald-300 text-sm mb-2">{title}</div>
			<pre className="text-emerald-100 text-sm whitespace-pre-wrap">{children}</pre>
		</div>
	);
}




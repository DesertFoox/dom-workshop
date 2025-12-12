import { SlideLayout } from "./SlideLayout";
import { CodeExample } from "./CodeExample";
import { OutputView } from "./OutputView";
import type { SlideData } from "../slides";

interface DataSlideProps {
	data: SlideData;
	index: number;
}

export function DataSlide({ data, index }: DataSlideProps) {
	return (
		<SlideLayout index={index}>
			<h2 className="heading">{data.title}</h2>
			<p className="subheading">{data.story}</p>
			<div className="grid md:grid-cols-2 gap-6">
				<CodeExample jsCode={data.jsCode} structure={data.structure} output={<OutputView>{data.output}</OutputView>} />
				{data.notes && (
					<div className="prose prose-invert max-w-none">
						<h4>Notes</h4>
						<p>{data.notes}</p>
					</div>
				)}
			</div>
		</SlideLayout>
	);
}




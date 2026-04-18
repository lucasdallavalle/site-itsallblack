type SectionHeadingProps = {
	kicker: string;
	title: string;
	description?: string;
	light?: boolean;
	className?: string;
};

export default function SectionHeading({
	kicker,
	title,
	description,
	light = false,
	className,
}: SectionHeadingProps) {
	return (
		<div className={className}>
			<p
				className={`section-kicker ${light ? "text-black/60" : "text-white/58"}`}
			>
				{kicker}
			</p>
			<h2
				className={`mt-3 font-display text-[2.1rem] leading-[0.95] sm:text-[2.6rem] ${
					light ? "text-black" : "text-white"
				}`}
			>
				{title}
			</h2>
			{description ? (
				<p
					className={`mt-3 max-w-[34rem] text-[0.98rem] leading-[1.65] sm:text-[1.03rem] ${
						light ? "text-black/72" : "text-white/72"
					}`}
				>
					{description}
				</p>
			) : null}
		</div>
	);
}

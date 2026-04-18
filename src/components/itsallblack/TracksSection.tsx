import { tracks } from "@/lib/itsallblack";
import SectionHeading from "@/components/itsallblack/SectionHeading";
import Reveal from "@/components/itsallblack/Reveal";

export default function TracksSection() {
	return (
		<section id="cursos" className="container-shell pt-6 lg:pt-10">
			<SectionHeading
				kicker="Tracks"
				title="Cursos como capas, não como tabela."
				description="Cada trilha tem personalidade própria, com visual de campanha e descrição curta para decidir rápido no mobile."
				className="max-w-[36rem]"
			/>

			<div className="mt-6 grid gap-4 lg:grid-cols-2">
				{tracks.map((track, index) => (
					<Reveal key={track.name} delay={0.05 * index}>
						<article className="ink-card h-full rounded-[24px] p-5 transition-transform duration-500 hover:-translate-y-1">
							<div className="flex items-start justify-between gap-4">
								<div>
									<p className="text-[0.68rem] uppercase tracking-[0.24em] text-white/48">
										{track.label}
									</p>
									<h3 className="mt-2 font-display text-[1.95rem] leading-[0.95] text-white">
										{track.name}
									</h3>
								</div>
								<div className="h-12 w-12 rounded-full border border-white/10 bg-white/6" />
							</div>
							<p className="mt-3 max-w-[27rem] text-[0.98rem] leading-[1.65] text-white/76">
								{track.description}
							</p>
						</article>
					</Reveal>
				))}
			</div>
		</section>
	);
}

import { manifestoLines } from "@/lib/itsallblack";
import SectionHeading from "@/components/itsallblack/SectionHeading";
import Reveal from "@/components/itsallblack/Reveal";

export default function ManifestoSection() {
	return (
		<section id="manifesto" className="container-shell pt-6 lg:pt-10">
			<div className="ink-card grid-noise rounded-[28px] p-5 sm:p-6 lg:grid lg:grid-cols-[0.86fr_1.14fr] lg:gap-8 lg:p-10">
				<SectionHeading
					kicker="Manifesto"
					title="Uma escola que fala com adultos."
					description="Não é sobre ser rebelde por estética. É sobre construir uma experiência de aprendizado mais honesta, mais viva e menos engessada."
					className="max-w-[35rem]"
				/>

				<div className="mt-6 grid gap-4 lg:mt-0">
					{manifestoLines.map((line, index) => (
						<Reveal key={line} delay={0.06 * index}>
							<div className="rounded-[22px] border border-white/10 bg-white/4 p-5 transition-transform duration-500 hover:-translate-y-1 sm:p-6">
								<p className="text-[0.72rem] uppercase tracking-[0.24em] text-white/48">
									0{index + 1}
								</p>
								<p className="mt-2 text-[1.15rem] leading-[1.55] text-white sm:text-[1.22rem]">
									{line}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

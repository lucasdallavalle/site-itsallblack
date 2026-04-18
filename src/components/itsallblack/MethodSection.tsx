import { methodPoints } from "@/lib/itsallblack";
import SectionHeading from "@/components/itsallblack/SectionHeading";
import Reveal from "@/components/itsallblack/Reveal";

export default function MethodSection() {
	return (
		<section id="metodo" className="container-shell pt-6 lg:pt-10">
			<div className="surface-card rounded-[28px] p-5 sm:p-6 lg:p-10">
				<SectionHeading
					kicker="Método"
					title="O sistema por trás da atitude."
					description="A estética é disruptiva, mas a lógica precisa ser clara. Aqui está a estrutura que sustenta o studio."
					light
					className="max-w-[35rem]"
				/>

				<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{methodPoints.map((point, index) => (
						<Reveal key={point.title} delay={0.05 * index}>
							<article className="h-full rounded-[22px] border border-black/8 bg-white p-5 shadow-[0_10px_28px_rgba(0,0,0,0.06)] transition-transform duration-500 hover:-translate-y-1">
								<p className="text-[0.7rem] uppercase tracking-[0.24em] text-black/42">
									0{index + 1}
								</p>
								<h3 className="mt-2 font-display text-[1.6rem] leading-[1] text-black">
									{point.title}
								</h3>
								<p className="mt-3 text-[0.96rem] leading-[1.65] text-black/72">
									{point.description}
								</p>
							</article>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

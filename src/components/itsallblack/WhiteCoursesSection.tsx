import Image from "next/image";
import Reveal from "@/components/itsallblack/Reveal";
import SectionHeading from "@/components/itsallblack/SectionHeading";

const stats = [
	{ value: "18+", label: "somente adultos" },
	{ value: "0", label: "provas tradicionais" },
	{ value: "2", label: "formatos: online e studio" },
];

export default function WhiteCoursesSection() {
	return (
		<section className="container-shell pt-8 lg:pt-14">
			<div className="surface-card rounded-[34px] p-4 sm:p-6 lg:p-8 xl:p-10">
				<div className="flex items-start justify-between gap-6">
					<SectionHeading
						kicker="Nossos cursos"
						title="Mais branco, mais respiro, mais leitura."
						description="Essa camada existe para equilibrar o preto forte do manifesto com uma comunicação mais aberta, limpa e moderna."
						light
						className="max-w-[44rem]"
					/>
					<div className="hidden rounded-full border border-black/10 px-4 py-2 text-[0.65rem] uppercase tracking-[0.22em] text-black/55 lg:inline-flex">
						Vercel-like spacing
					</div>
				</div>

				<div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
					<Reveal>
						<div className="paper-frame bg-white p-3 sm:p-4">
							<div className="overflow-hidden rounded-[18px] border border-black/8 bg-white">
								<Image
									src="/itsallblack/american-profile.jpg"
									alt="Campanha da Its All Black em preto e branco"
									width={1200}
									height={1400}
									className="h-full w-full object-cover object-center grayscale contrast-110"
								/>
							</div>
						</div>
					</Reveal>

					<Reveal delay={0.08}>
						<div className="space-y-6 lg:pl-2">
							<div className="max-w-[30rem]">
								<h3 className="font-display text-[clamp(2.9rem,5vw,4.8rem)] leading-[0.88] text-black text-balance">
									Idioma sem excesso. Presença sem barulho.
								</h3>
								<p className="mt-4 text-[1rem] leading-[1.75] text-black/72">
									A escola usa imagem forte, mas também sabe diminuir o volume
									quando precisa. Esse bloco abre espaço para respirar e dá uma
									leitura mais premium, mais limpa e mais atual.
								</p>
							</div>

							<div className="grid gap-3">
								{stats.map((stat, index) => (
									<div
										key={stat.label}
										className="flex items-center justify-between gap-4 border-t border-black/10 pt-4"
									>
										<div className="flex items-center gap-4">
											<p className="font-display text-[2.2rem] leading-none text-black">
												{stat.value}
											</p>
											<p className="max-w-[16rem] text-[0.84rem] uppercase tracking-[0.18em] text-black/56">
												{stat.label}
											</p>
										</div>
										<p className="text-[0.72rem] uppercase tracking-[0.22em] text-black/30">
											0{index + 1}
										</p>
									</div>
								))}
							</div>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

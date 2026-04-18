import Image from "next/image";
import { feedCards } from "@/lib/itsallblack";
import SectionHeading from "@/components/itsallblack/SectionHeading";
import Reveal from "@/components/itsallblack/Reveal";

export default function EditorialGrid() {
	return (
		<section className="container-shell pt-5 lg:pt-10">
			<SectionHeading
				kicker="Feed manifesto"
				title="A estética do Instagram vira arquitetura do site."
				description="Cada post é tratado como peça editorial: contraste alto, tipografia protagonista e recorte que parece campanha, não catálogo."
				className="max-w-[34rem]"
			/>

			<div className="mt-6 grid gap-5 lg:grid-cols-3 lg:auto-rows-[minmax(16rem,auto)] lg:gap-6">
				{feedCards.map((card, index) => {
					const isDark = card.tone === "dark";
					const cardClass =
						index === 0
							? "lg:col-span-2 lg:min-h-[31rem]"
							: index === 1
								? "lg:min-h-[31rem]"
								: index === 2
									? "lg:min-h-[22rem]"
									: "lg:col-span-2 lg:min-h-[22rem]";

					return (
						<Reveal key={card.id} delay={0.08 * index}>
							<article
								className={`poster-frame min-h-[32rem] transition-transform duration-500 hover:-translate-y-1 ${
									isDark ? "ink-card" : "paper-frame"
								} ${cardClass}`}
							>
								{card.image ? (
									<Image
										src={card.image}
										alt={card.title}
										fill
										sizes="(max-width: 1023px) 100vw, 33vw"
										className={`object-cover ${
											index === 0 ? "object-center" : "object-top"
										} transition-transform duration-700 hover:scale-[1.02]`}
									/>
								) : null}
								<div
									className={`absolute inset-0 ${
										isDark
											? "bg-[linear-gradient(180deg,rgba(0,0,0,0.16),rgba(0,0,0,0.76))]"
											: "bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.52))]"
									}`}
								/>
								<div className="absolute inset-0 flex flex-col justify-between p-4 lg:p-5">
									<div className="flex items-start justify-between gap-3">
										<span
											className={`rounded-full border px-3 py-1 text-[0.62rem] uppercase tracking-[0.24em] ${
												isDark
													? "border-white/12 bg-white/6 text-white/78"
													: "border-black/10 bg-white/80 text-black/72"
											}`}
										>
											{card.eyebrow}
										</span>
										<span
											className={`text-[0.62rem] uppercase tracking-[0.24em] ${
												isDark ? "text-white/56" : "text-black/48"
											}`}
										>
											0{index + 1}
										</span>
									</div>

									<div className="max-w-[28rem]">
										<h3
											className={`font-display text-[2.6rem] leading-[0.88] text-balance lg:text-[clamp(2.8rem,3.2vw,4.5rem)] ${
												isDark ? "text-white" : "text-black"
											}`}
										>
											{card.title}
										</h3>
										<p
											className={`mt-3 text-[0.95rem] leading-[1.6] ${
												isDark ? "text-white/84" : "text-black/76"
											}`}
										>
											{card.description}
										</p>
										<div className="mt-4 inline-flex max-w-[16rem] rounded-full border border-current/12 px-3 py-2 text-[0.68rem] uppercase tracking-[0.16em]">
											{card.highlight}
										</div>
									</div>
								</div>
							</article>
						</Reveal>
					);
				})}
			</div>
		</section>
	);
}

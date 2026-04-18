import Image from "next/image";
import SectionHeading from "@/components/itsallblack/SectionHeading";
import Reveal from "@/components/itsallblack/Reveal";

const studioTags = [
	"música",
	"sinuca",
	"conversação",
	"whiskey",
	"feeling",
	"presença",
];

export default function StudioSection() {
	return (
		<section className="container-shell pt-6 lg:pt-10">
			<div className="paper-frame p-5 sm:p-6 lg:p-10">
				<SectionHeading
					kicker="Ambiente"
					title="Studio com clima de backstage."
					description="O espaço também ensina. A atmosfera precisa parecer um lugar onde gente adulta quer ficar depois da aula."
					light
					className="max-w-[36rem]"
				/>

				<div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
					<Reveal>
						<div className="poster-frame min-h-[22rem] bg-black">
							<Image
								src="/itsallblack/manifesto.jpg"
								alt="Manifesto visual da Its All Black"
								fill
								sizes="(max-width: 640px) 100vw, 60vw"
								className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
							/>
							<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(0,0,0,0.76))]" />
						</div>
					</Reveal>

					<Reveal delay={0.08}>
						<div className="surface-card rounded-[24px] p-5">
							<p className="section-kicker text-black/52">Atmosfera</p>
							<div className="mt-4 flex flex-wrap gap-2">
								{studioTags.map((tag) => (
									<span
										key={tag}
										className="rounded-full border border-black/10 px-3 py-2 text-[0.7rem] uppercase tracking-[0.18em] text-black/70 transition-transform duration-300 hover:-translate-y-0.5"
									>
										{tag}
									</span>
								))}
							</div>
							<div className="mt-5 overflow-hidden rounded-[20px] bg-black p-3">
								<Image
									src="/itsallblack/logo-mark.jpg"
									alt="Logo da Its All Black"
									width={360}
									height={360}
									className="float-gentle mx-auto h-auto w-[180px] object-contain"
								/>
							</div>
							<p className="mt-4 text-[0.96rem] leading-[1.7] text-black/72">
								A identidade visual precisa reforçar presença, liberdade e
								pertencimento. O site nasce para parecer uma extensão do feed.
							</p>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

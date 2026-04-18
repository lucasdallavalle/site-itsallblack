import Link from "next/link";
import { brand } from "@/lib/itsallblack";
import Reveal from "@/components/itsallblack/Reveal";

export default function CTASection() {
	return (
		<section id="contato" className="container-shell py-8 lg:py-12">
			<div className="poster-frame overflow-hidden rounded-[28px] bg-black p-5 sm:p-6 lg:p-10">
				<div className="grid-noise absolute inset-0 opacity-30" />
				<div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
					<Reveal>
						<div className="max-w-[42rem]">
							<p className="section-kicker text-white/52">Contato</p>
							<h2 className="mt-3 font-display text-[2.35rem] leading-[0.92] text-white sm:text-[3rem] lg:text-[4rem]">
								Se o ensino tradicional te cansa, esse é o teu lugar.
							</h2>
							<p className="mt-4 max-w-[34rem] text-[1rem] leading-[1.7] text-white/78">
								{brand.ageRule} Fala com a escola, entende os formatos e entra
								para uma experiência mais livre, mais adulta e mais intensa.
							</p>
							<p className="mt-3 text-[0.78rem] uppercase tracking-[0.22em] text-white/52">
								Marcelo: {brand.whatsapp}
							</p>
						</div>
					</Reveal>

					<Reveal delay={0.08}>
						<div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
							<Link
								href={brand.whatsappHref}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-[0.76rem] uppercase tracking-[0.22em] text-black transition hover:-translate-y-0.5"
							>
								Entrar em contato
							</Link>
							<Link
								href="https://www.instagram.com/itsallblackbg/"
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/14 bg-white/6 px-5 text-[0.76rem] uppercase tracking-[0.22em] text-white transition hover:border-white/32 hover:bg-white/10"
							>
								Abrir Instagram
							</Link>
							<Link
								href="#cursos"
								className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/14 bg-transparent px-5 text-[0.76rem] uppercase tracking-[0.22em] text-white transition hover:border-white/32 hover:bg-white/6"
							>
								Ver cursos
							</Link>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

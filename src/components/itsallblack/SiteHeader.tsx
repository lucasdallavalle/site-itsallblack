import Link from "next/link";
import BrandMark from "@/components/itsallblack/BrandMark";
import { brand } from "@/lib/itsallblack";

const links = [
	{ href: "#manifesto", label: "Manifesto" },
	{ href: "#metodo", label: "Método" },
	{ href: "#cursos", label: "Cursos" },
	{ href: "#contato", label: "Contato" },
];

export default function SiteHeader() {
	return (
		<header className="sticky top-0 z-50 border-b border-white/8 bg-black/76 backdrop-blur-xl">
			<div className="mx-auto flex w-full max-w-[1560px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
				<BrandMark compact />
				<nav className="flex items-center gap-2 overflow-x-auto whitespace-nowrap lg:gap-3">
					{links.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="rounded-full border border-white/10 px-3 py-2 text-[0.64rem] uppercase tracking-[0.22em] text-white/80 transition hover:border-white/30 hover:bg-white/6 lg:px-4"
						>
							{link.label}
						</Link>
					))}
					<Link
						href={brand.whatsappHref}
						target="_blank"
						rel="noreferrer"
						className="hidden rounded-full bg-white px-4 py-2 text-[0.64rem] uppercase tracking-[0.22em] text-black transition hover:-translate-y-0.5 lg:inline-flex"
					>
						WhatsApp
					</Link>
				</nav>
			</div>
		</header>
	);
}

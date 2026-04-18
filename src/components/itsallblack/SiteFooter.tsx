import BrandMark from "@/components/itsallblack/BrandMark";
import { brand } from "@/lib/itsallblack";

export default function SiteFooter() {
	return (
		<footer className="container-shell pb-8 pt-6 lg:pb-10">
			<div className="flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
				<BrandMark compact />
				<div className="text-[0.72rem] uppercase tracking-[0.22em] text-white/48">
					<p>{brand.location}</p>
					<p className="mt-1">{brand.instagram}</p>
					<p className="mt-1">{brand.whatsapp}</p>
				</div>
			</div>
		</footer>
	);
}

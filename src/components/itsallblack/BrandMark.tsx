import Image from "next/image";

type BrandMarkProps = {
	className?: string;
	compact?: boolean;
};

export default function BrandMark({ className, compact = false }: BrandMarkProps) {
	return (
		<div className={`flex items-center gap-3 ${className ?? ""}`}>
			<div
				className={`relative overflow-hidden rounded-full border border-white/10 bg-black ${
					compact ? "h-10 w-10" : "h-12 w-12"
				}`}
			>
				<Image
					src="/itsallblack/logo-mark.jpg"
					alt="Its All Black"
					fill
					sizes={compact ? "40px" : "48px"}
					className="object-contain"
				/>
			</div>
			<div className="leading-none">
				<p
					className={`font-display text-white ${
						compact ? "text-[0.92rem]" : "text-[1rem]"
					}`}
				>
					It&apos;s All Black
				</p>
				<p className="mt-1 text-[0.65rem] uppercase tracking-[0.26em] text-white/62">
					Language studio
				</p>
			</div>
		</div>
	);
}

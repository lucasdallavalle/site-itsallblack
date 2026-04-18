import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
	children: ReactNode;
	delay?: number;
	className?: string;
};

export default function Reveal({
	children,
	delay = 0,
	className,
}: RevealProps) {
	const style = {
		"--reveal-delay": `${delay}s`,
	} as CSSProperties;

	return (
		<div className={`reveal-up ${className ?? ""}`.trim()} style={style}>
			{children}
		</div>
	);
}

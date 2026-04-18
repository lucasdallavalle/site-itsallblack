import "./globals.scss";
import type { Metadata } from "next";
import SiteHeader from "@/components/itsallblack/SiteHeader";
import SiteFooter from "@/components/itsallblack/SiteFooter";

export const metadata: Metadata = {
	title: "It's All Black | Language Studio",
	description:
		"Site editorial e mobile-first para a Its All Black, uma escola de idiomas com estética black and white, atitude e método para adultos.",
	icons: {
		icon: [{ url: "/itsallblack/logo-mark.jpg", type: "image/jpeg" }],
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body>
				<SiteHeader />
				{children}
				<SiteFooter />
			</body>
		</html>
	);
}

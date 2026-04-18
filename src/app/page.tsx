import ItsAllBlackHero from "@/components/itsallblack/ItsAllBlackHero";
import WhiteCoursesSection from "@/components/itsallblack/WhiteCoursesSection";
import EditorialGrid from "@/components/itsallblack/EditorialGrid";
import ManifestoSection from "@/components/itsallblack/ManifestoSection";
import MethodSection from "@/components/itsallblack/MethodSection";
import TracksSection from "@/components/itsallblack/TracksSection";
import StudioSection from "@/components/itsallblack/StudioSection";
import CTASection from "@/components/itsallblack/CTASection";

export default function Home() {
	return (
		<main className="overflow-x-clip space-y-8 pb-10 lg:space-y-14 lg:pb-16">
			<ItsAllBlackHero />
			<WhiteCoursesSection />
			<EditorialGrid />
			<ManifestoSection />
			<MethodSection />
			<TracksSection />
			<StudioSection />
			<CTASection />
		</main>
	);
}

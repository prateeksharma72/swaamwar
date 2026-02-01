import HighlightBanner from "../components/HighlightBanner";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ProfileCard from "../components/ProfileCard";
import StatsRow from "../components/StatsRow";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf7] pb-20">
      <Navbar />
      <HeroSection />
      <StatsRow />
      <HighlightBanner />
      <ProfileCard />
    </main>
  );
}

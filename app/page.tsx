import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Mission } from "@/components/mission";
import { FeatureCards } from "@/components/feature-cards";
import { SocialLinks } from "@/components/social-links";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Mission />
      <FeatureCards />
      <SocialLinks />
      <Footer />
    </main>
  );
}

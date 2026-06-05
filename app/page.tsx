import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero";
import { ChefSection } from "@/components/chef";
import { MenuSection } from "@/components/menu";
import { ReservationSection } from "@/components/reservation";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow flex flex-col">
        <HeroSection />
        <ChefSection />
        <MenuSection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}

import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Moments from "@/components/Moments";
import Venue from "@/components/Venue";
import Celebrations from "@/components/Celebrations";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="page">
      <Loader />
      <Hero />
      <Welcome />
      <Moments />
      <Venue />
      <Celebrations />
      <Footer />
    </main>
  );
}

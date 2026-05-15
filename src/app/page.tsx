import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Impact } from "@/components/Impact";
import { Leadership } from "@/components/Leadership";
import { ProductFocus } from "@/components/ProductFocus";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Career />
        <ProductFocus />
        <Leadership />
        <Impact />
      </main>
      <Footer />
    </>
  );
}

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Categories } from "./components/Categories";
import { AboutSection } from "./components/AboutSection";
import { Reviews } from "./components/Reviews";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fdfcf9]">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Categories />
        <AboutSection />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
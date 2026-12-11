
import Hero from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";

import Products from "./Products";
import Collections from "./Collections";
import NewArrivals from "./NewArrivals";
import About from "./About";
import Contact from "./Contact";

function Home() {
  return (
    <main className="home-page">

      {/* 1. HOME BANNER */}
      <section id="home" className="home-screen hero-screen">
        <Hero />
      </section>

      {/* 2. SHOP */}
      <section id="shop" className="home-screen shop-screen">
        <Products />
      </section>

      {/* 3. CATEGORIES */}
      <section id="categories" className="home-screen category-screen">
        <CategorySection />
      </section>

      {/* 4. COLLECTIONS */}
      <section id="collections" className="home-screen collections-screen">
        <Collections />
      </section>

      {/* 5. NEW ARRIVALS */}
      <section id="new-arrivals" className="home-screen arrivals-screen">
        <NewArrivals />
      </section>

      {/* 6. ABOUT */}
      <section id="about" className="home-screen about-screen">
        <About />
      </section>

      {/* 7. CONTACT */}
      <section id="contact" className="home-screen contact-screen">
        <Contact />
      </section>

    </main>
  );
}

export default Home;

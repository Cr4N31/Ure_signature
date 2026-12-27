import BestSellers from "../components/home/BestSellers";
import CategoryBanner from "../components/home/CategoryBanner";
import Hero from "../components/home/Hero";
import ScrollFade from "../shared/ScrollFade";
import UliVine from "../shared/UiiVine";
import {
  bestSellers,
  menBestSellers,
  womenBestSellers,
} from "../data/products";
import About from "../components/home/About";
import Carousel from "../components/home/Carousel";
import Newsletter from "../shared/Newsletter";

function Home() {
  return (
    <main>
      <ScrollFade>
        <Hero />
        <BestSellers products={bestSellers} />
        <CategoryBanner title="Men" image="/img/men.jpg" />
        <BestSellers
          title="Best sellers for men"
          products={menBestSellers}
          href="/shop/men"
        />
        <CategoryBanner title="Women" image="/img/women.jpg" />
        <BestSellers
          title="Best sellers for women"
          products={womenBestSellers}
          href="/shop/women"
        />
        <About />
        <Carousel />
        <Newsletter />
        <UliVine />
      </ScrollFade>
    </main>
  );
}
export default Home;

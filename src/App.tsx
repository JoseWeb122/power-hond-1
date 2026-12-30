import { ShopProvider } from "./lib/shop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import Shop from "./components/Shop";
import CategoryShowcase from "./components/CategoryShowcase";
import Carousel from "./components/Carousel";
import BrandStory from "./components/BrandStory";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import QuickView from "./components/QuickView";
import BagDrawer from "./components/BagDrawer";
import SizeGuide from "./components/SizeGuide";
import Toasts from "./components/Toasts";

export default function App() {
  return (
    <ShopProvider>
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-[3px] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
      >
        Skip to the collection
      </a>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Shop />
        <CategoryShowcase />
        <Carousel />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
      <QuickView />
      <BagDrawer />
      <SizeGuide />
      <Toasts />
    </ShopProvider>
  );
}

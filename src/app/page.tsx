import Hero from "@/components/hero";
import ProductCatalog from "@/components/product-catalog";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductCatalog />
      </main>
      <footer className="bg-[#0b2a4a] text-white/60 py-8 text-center text-sm">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Apex NetCode. All rights reserved.</p>
          <p className="mt-1">Trusted Dental Equipment Distributor</p>
        </div>
      </footer>
    </>
  );
}

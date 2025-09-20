import { Suspense } from 'react';
import { Hero } from '@/components/hero';
import { FeaturedProducts } from '@/components/featured-products';
import { NewArrivals } from '@/components/new-arrivals';
import { Categories } from '@/components/categories';
import { Newsletter } from '@/components/newsletter';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<div>Loading...</div>}>
          <FeaturedProducts />
        </Suspense>
        <Suspense fallback={<div>Loading...</div>}>
          <NewArrivals />
        </Suspense>
        <Categories />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

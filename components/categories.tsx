'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export function Categories() {
  const categories: Category[] = [
    {
      id: '1',
      name: 'Sex Dolls',
      slug: 'sex-dolls',
      description: 'Realistic adult dolls and companions',
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S6991964a249a407e9d5ad51f7d99cb81j.jpg_960x960q75.jpg_.avif',
      productCount: 15
    },
    {
      id: '2',
      name: 'Masturbation Toys',
      slug: 'masturbation-toys',
      description: 'Adult toys for personal pleasure',
      image: 'https://ae01.alicdn.com/kf/S80893ff784204f0694852fa0102cf494C.jpg',
      productCount: 8
    },
    {
      id: '3',
      name: 'Accessories',
      slug: 'accessories',
      description: 'Adult product accessories and care items',
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S4e5b1406651d4eec9a234396af9d00edb.jpg_960x960q75.jpg_.avif',
      productCount: 12
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Shop by Category</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated categories to find exactly what you're looking for
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Card key={category.id} className="group relative overflow-hidden hover:shadow-xl transition-all duration-300">
              <Link href={`/categories/${category.slug}`}>
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category info overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-white/90 mb-3">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-white/80">
                          {category.productCount} products
                        </span>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          className="group-hover:bg-white group-hover:text-black transition-colors"
                        >
                          Shop Now
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/categories">
              View All Categories
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

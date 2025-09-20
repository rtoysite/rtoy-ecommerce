'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart, Star, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  brand: string;
  category: string;
}

export function NewArrivals() {
  // This would come from your API/database
  const newArrivals: Product[] = [
    {
      id: '5',
      name: 'QUBANLV Latest Model 170cm Premium Silicone Doll',
      slug: 'qubanlv-latest-model-170cm',
      price: 399.99,
      comparePrice: 799.99,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S6991964a249a407e9d5ad51f7d99cb81j.jpg_960x960q75.jpg_.avif',
      rating: 4.9,
      reviewCount: 500,
      isNew: true,
      brand: 'QUBANLV',
      category: 'Sex Dolls'
    },
    {
      id: '6',
      name: 'QUBANLV Compact 120cm Travel-Friendly Doll',
      slug: 'qubanlv-compact-120cm-travel',
      price: 249.99,
      comparePrice: 499.99,
      image: 'https://ae01.alicdn.com/kf/S80893ff784204f0694852fa0102cf494C.jpg',
      rating: 4.7,
      reviewCount: 300,
      isNew: true,
      brand: 'QUBANLV',
      category: 'Sex Dolls'
    },
    {
      id: '7',
      name: 'QUBANLV Advanced Masturbation Sleeve Set',
      slug: 'qubanlv-advanced-masturbation-sleeve',
      price: 59.99,
      comparePrice: 99.99,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S4e5b1406651d4eec9a234396af9d00edb.jpg_960x960q75.jpg_.avif',
      rating: 4.8,
      reviewCount: 150,
      isNew: true,
      brand: 'QUBANLV',
      category: 'Masturbation Toys'
    },
    {
      id: '8',
      name: 'QUBANLV Professional Cleaning Kit',
      slug: 'qubanlv-professional-cleaning-kit',
      price: 29.99,
      comparePrice: 49.99,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S6991964a249a407e9d5ad51f7d99cb81j.jpg_960x960q75.jpg_.avif',
      rating: 4.6,
      reviewCount: 200,
      isNew: true,
      brand: 'QUBANLV',
      category: 'Accessories'
    }
  ];

  const handleAddToCart = (product: Product) => {
    // Add to cart logic
    console.log('Adding to cart:', product);
  };

  const handleAddToWishlist = (product: Product) => {
    // Add to wishlist logic
    console.log('Adding to wishlist:', product);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">New Arrivals</h2>
            <p className="text-xl text-muted-foreground">
              Fresh products just added to our collection
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/products?filter=new">
              View All New
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <Card key={product.id} className="group relative overflow-hidden hover:shadow-lg transition-all duration-300">
              <CardHeader className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* New badge */}
                  <div className="absolute top-2 left-2">
                    <Badge variant="destructive" className="text-xs animate-pulse">
                      NEW
                    </Badge>
                  </div>

                  {/* Action buttons */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleAddToWishlist(product)}
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Discount badge */}
                  {product.comparePrice && (
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="outline" className="bg-background/80">
                        {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
                      </Badge>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">{product.brand}</div>
                  <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                    <Link href={`/products/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.rating} ({product.reviewCount})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold">C${product.price.toFixed(2)}</span>
                    {product.comparePrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        C${product.comparePrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button 
                  className="w-full" 
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

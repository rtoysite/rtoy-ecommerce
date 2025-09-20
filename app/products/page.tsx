'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, ShoppingCart, Star, Filter, Grid, List } from 'lucide-react';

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
  isFeatured?: boolean;
  brand: string;
  category: string;
}

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock products data - in real app, this would come from API
  const products: Product[] = [
    {
      id: '1',
      name: 'QUBANLV High Quality Sex Doll 160cm Silicone Mature Female',
      slug: 'qubanlv-high-quality-sex-doll-160cm',
      price: 333.38,
      comparePrice: 724.74,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S6991964a249a407e9d5ad51f7d99cb81j.jpg_960x960q75.jpg_.avif',
      rating: 4.9,
      reviewCount: 2000,
      isNew: true,
      isFeatured: true,
      brand: 'QUBANLV',
      category: 'Sex Dolls'
    },
    {
      id: '2',
      name: 'QUBANLV Realistic Adult Doll 140cm with Metal Skeleton',
      slug: 'qubanlv-realistic-adult-doll-140cm',
      price: 299.99,
      comparePrice: 599.99,
      image: 'https://ae01.alicdn.com/kf/S80893ff784204f0694852fa0102cf494C.jpg',
      rating: 4.8,
      reviewCount: 1500,
      isFeatured: true,
      brand: 'QUBANLV',
      category: 'Sex Dolls'
    },
    {
      id: '3',
      name: 'QUBANLV Premium Masturbation Toy with Realistic Feel',
      slug: 'qubanlv-premium-masturbation-toy',
      price: 89.99,
      comparePrice: 149.99,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S4e5b1406651d4eec9a234396af9d00edb.jpg_960x960q75.jpg_.avif',
      rating: 4.7,
      reviewCount: 800,
      isNew: true,
      brand: 'QUBANLV',
      category: 'Masturbation Toys'
    },
    {
      id: '4',
      name: 'QUBANLV Metal Skeleton Adult Male Sex Dolls',
      slug: 'qubanlv-metal-skeleton-adult-male',
      price: 341.38,
      comparePrice: 726.34,
      image: 'https://ae-pic-a1.aliexpress-media.com/kf/S4e5b1406651d4eec9a234396af9d00edb.jpg_960x960q75.jpg_.avif',
      rating: 4.9,
      reviewCount: 2000,
      brand: 'QUBANLV',
      category: 'Sex Dolls'
    },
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

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Sex Dolls', label: 'Sex Dolls' },
    { value: 'Masturbation Toys', label: 'Masturbation Toys' },
    { value: 'Accessories', label: 'Accessories' },
  ];

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product) => {
    console.log('Adding to cart:', product);
  };

  const handleAddToWishlist = (product: Product) => {
    console.log('Adding to wishlist:', product);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">All Products</h1>
          <p className="text-muted-foreground">
            Discover our complete collection of premium adult products
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="icon"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid/List */}
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        }>
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group relative overflow-hidden hover:shadow-lg transition-all duration-300">
              <CardHeader className="p-0">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {product.isNew && (
                      <Badge variant="destructive" className="text-xs">
                        New
                      </Badge>
                    )}
                    {product.isFeatured && (
                      <Badge variant="secondary" className="text-xs">
                        Featured
                      </Badge>
                    )}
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
                      {product.rating} ({product.reviewCount.toLocaleString()})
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

        {/* No results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No products found matching your criteria.</p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

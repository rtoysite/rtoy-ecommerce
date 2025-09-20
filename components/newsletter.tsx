'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubscribed(true);
    setIsLoading(false);
    toast.success('Successfully subscribed to our newsletter!');
    setEmail('');
  };

  if (isSubscribed) {
    return (
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-2xl mx-auto bg-primary border-primary-foreground/20">
            <CardContent className="p-8 text-center">
              <CheckCircle className="h-16 w-16 mx-auto mb-4 text-green-400" />
              <h2 className="text-2xl font-bold mb-2">Thank You for Subscribing!</h2>
              <p className="text-primary-foreground/80">
                You'll receive our latest updates and exclusive offers via email.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about new products, 
              exclusive offers, and special promotions.
            </p>
          </div>

          <Card className="max-w-2xl mx-auto bg-primary border-primary-foreground/20">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-foreground/60" />
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:bg-primary-foreground/20"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={isLoading}
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  >
                    {isLoading ? 'Subscribing...' : 'Subscribe'}
                  </Button>
                </div>
                
                <p className="text-sm text-primary-foreground/60">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold mb-2">10% OFF</div>
              <div className="text-primary-foreground/80">Your first order</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Free Shipping</div>
              <div className="text-primary-foreground/80">On orders over C$100</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Exclusive</div>
              <div className="text-primary-foreground/80">Member-only deals</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

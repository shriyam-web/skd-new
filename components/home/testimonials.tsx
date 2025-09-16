'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    designation: 'Business Owner',
    location: 'Delhi',
    rating: 5,
    text: 'SKD Propworld helped me find the perfect plot in YEIDA Sector 18. Their expertise and transparency throughout the process was exceptional. The proximity to the airport and film city makes it a great investment.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    designation: 'IT Professional',
    location: 'Noida',
    rating: 5,
    text: 'Excellent service and professional approach. The team at SKD Propworld guided us through every step of buying our dream plot. The location advantage of being near ICC stadium and F1 track is amazing.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 3,
    name: 'Amit Gupta',
    designation: 'Entrepreneur',
    location: 'Ghaziabad',
    rating: 5,
    text: 'I invested in multiple plots through SKD Propworld in YEIDA. Their market knowledge and after-sales support is outstanding. The connectivity via Yamuna Expressway makes it a perfect choice.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 4,
    name: 'Sunita Verma',
    designation: 'Doctor',
    location: 'Greater Noida',
    rating: 5,
    text: 'Professional team with deep knowledge of YEIDA sectors. They helped me choose the right plot considering future infrastructure development. Highly recommended for anyone looking to invest in YEIDA.',
    image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            What Our <span className="skd-gold-text">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients 
            have to say about their experience with SKD Propworld.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div 
            className="property-card p-8 md:p-12 text-center animate-fade-in"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <Quote className="w-12 h-12 text-primary mx-auto mb-6 opacity-20" />
            
            <div className="mb-6">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </p>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary"
              />
              <div className="text-left">
                <div className="font-playfair font-semibold text-lg">
                  {testimonials[currentIndex].name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonials[currentIndex].designation}
                </div>
                <div className="text-xs text-primary">
                  {testimonials[currentIndex].location}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="rounded-full w-10 h-10 p-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="rounded-full w-10 h-10 p-0"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-fade-in animation-delay-200">
            <div className="text-3xl font-playfair font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Happy Families</div>
          </div>
          <div className="animate-fade-in animation-delay-400">
            <div className="text-3xl font-playfair font-bold text-primary mb-2">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="animate-fade-in animation-delay-600">
            <div className="text-3xl font-playfair font-bold text-primary mb-2">₹500Cr+</div>
            <div className="text-sm text-muted-foreground">Properties Sold</div>
          </div>
          <div className="animate-fade-in animation-delay-600">
            <div className="text-3xl font-playfair font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Years Trusted</div>
          </div>
        </div>
      </div>
    </section>
  );
}
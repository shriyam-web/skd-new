'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  date: string;
  link?: string;
  published: boolean;
}

export function SkdNews() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    // Fetch news from API or local data
    // For demo, using static data
    const demoNews: NewsItem[] = [
      {
        id: 1,
        title: 'YEIDA Announces New Infrastructure Development Plan',
        summary: 'Major infrastructure projects including metro connectivity and road widening approved for YEIDA sectors.',
        image: 'https://images.pexels.com/photos/1769213/pexels-photo-1769213.jpeg?auto=compress&cs=tinysrgb&w=600',
        date: '2025-01-15',
        published: true,
      },
      {
        id: 2,
        title: 'Noida International Airport Construction Update',
        summary: 'Airport construction is on track for completion by 2025, boosting property values in surrounding areas.',
        image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=600',
        date: '2025-01-12',
        published: true,
      },
      {
        id: 3,
        title: 'Film City Project Gets Final Approval',
        summary: 'The much-awaited Film City project in YEIDA receives final governmental approval for development.',
        image: 'https://images.pexels.com/photos/1015568/pexels-photo-1015568.jpeg?auto=compress&cs=tinysrgb&w=600',
        date: '2025-01-10',
        published: true,
      },
      {
        id: 4,
        title: 'Real Estate Investment Opportunities in Greater Noida',
        summary: 'Expert analysis on the best investment opportunities and sectors showing highest growth potential.',
        image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600',
        date: '2025-01-08',
        published: true,
      },
      {
        id: 5,
        title: 'New Policy Changes for Property Buyers in UP',
        summary: 'Government announces simplified property registration process and reduced stamp duty for residential properties.',
        image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
        date: '2025-01-05',
        published: true,
      },
    ];
    
    setNews(demoNews.filter(item => item.published));
  }, []);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            SKD <span className="skd-gold-text">News & Updates</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay informed with the latest real estate news, market trends, and 
            development updates from YEIDA and Greater Noida region.
          </p>
        </div>

        {/* Featured News */}
        {news.length > 0 && (
          <div className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="animate-slide-in-left">
                <Image
                  src={news[0].image}
                  alt={news[0].title}
                  width={600}
                  height={400}
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="animate-slide-in-right">
                <div className="flex items-center text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(news[0].date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
                <h3 className="text-3xl font-playfair font-bold mb-4">
                  {news[0].title}
                </h3>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {news[0].summary}
                </p>
                <Button className="btn-primary">
                  Read Full Story
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.slice(1).map((item, index) => (
            <div
              key={item.id}
              className="property-card group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-xs">{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <h4 className="font-playfair font-semibold mb-3 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {item.summary}
                </p>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="text-primary hover:text-primary-dark w-full justify-between"
                >
                  Read More
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="btn-secondary">
            <Link href="/blog">
              View All News & Articles
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
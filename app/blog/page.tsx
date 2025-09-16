'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const blogPosts = [
  {
    id: 1,
    title: 'YEIDA Real Estate Market Trends 2025: What Investors Need to Know',
    excerpt: 'Comprehensive analysis of YEIDA property market trends, price movements, and investment opportunities in 2025.',
    image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'SKD Research Team',
    date: '2025-01-15',
    category: 'Market Analysis',
    readTime: '8 min read',
    featured: true,
  },
  {
    id: 2,
    title: 'Complete Guide to Buying Residential Plots in YEIDA',
    excerpt: 'Step-by-step guide covering documentation, legal aspects, and key considerations when purchasing YEIDA residential plots.',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Legal Advisory Team',
    date: '2025-01-12',
    category: 'Buying Guide',
    readTime: '12 min read',
    featured: false,
  },
  {
    id: 3,
    title: 'Noida International Airport Impact on YEIDA Property Values',
    excerpt: 'How the upcoming Noida International Airport is driving property appreciation in YEIDA sectors.',
    image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Market Analyst',
    date: '2025-01-10',
    category: 'Infrastructure',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 4,
    title: 'Film City Development: Boosting YEIDA Real Estate Prospects',
    excerpt: 'Exploring how the Film City project is transforming YEIDA into an entertainment hub and its impact on property demand.',
    image: 'https://images.pexels.com/photos/1015568/pexels-photo-1015568.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Development Team',
    date: '2025-01-08',
    category: 'Development',
    readTime: '7 min read',
    featured: false,
  },
  {
    id: 5,
    title: 'Investment Strategies for YEIDA Residential Plots',
    excerpt: 'Expert strategies for maximizing returns on YEIDA residential plot investments, including timing and sector selection.',
    image: 'https://images.pexels.com/photos/1769213/pexels-photo-1769213.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Investment Advisor',
    date: '2025-01-05',
    category: 'Investment',
    readTime: '10 min read',
    featured: false,
  },
  {
    id: 6,
    title: 'YEIDA vs Greater Noida: Comparative Analysis for Investors',
    excerpt: 'Detailed comparison between YEIDA and Greater Noida properties, helping investors make informed decisions.',
    image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Research Team',
    date: '2025-01-03',
    category: 'Comparison',
    readTime: '9 min read',
    featured: false,
  },
];

const categories = ['All', 'Market Analysis', 'Buying Guide', 'Infrastructure', 'Development', 'Investment', 'Comparison'];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-skd-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            SKD Propworld <span className="skd-gold-text">Blog</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stay updated with the latest real estate insights, market trends, and 
            expert advice for YEIDA and Greater Noida properties.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filter */}
        <Card className="property-card mb-12">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Featured Post */}
        {featuredPost && selectedCategory === 'All' && !searchQuery && (
          <div className="mb-16">
            <h2 className="text-2xl font-playfair font-bold mb-8">Featured Article</h2>
            <Card className="property-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-black">
                    Featured
                  </Badge>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {featuredPost.author}
                    </div>
                    <Badge variant="secondary">{featuredPost.category}</Badge>
                  </div>
                  <h3 className="text-2xl font-playfair font-bold mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {featuredPost.readTime}
                    </span>
                    <Button asChild className="btn-primary">
                      <Link href={`/blog/${featuredPost.id}`}>
                        Read More
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            {searchQuery || selectedCategory !== 'All' 
              ? `Showing ${filteredPosts.length} articles` 
              : `${blogPosts.length} articles available`}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <Card
              key={post.id}
              className="property-card group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <Badge className="absolute top-4 left-4 bg-primary/90 text-black">
                  {post.category}
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    {post.author}
                  </div>
                </div>
                
                <h3 className="font-playfair font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {post.readTime}
                  </span>
                  <Button asChild size="sm" variant="ghost" className="text-primary hover:text-primary-dark">
                    <Link href={`/blog/${post.id}`}>
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-2xl font-playfair font-semibold mb-4">No Articles Found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria or browse all available articles.
            </p>
            <Button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="btn-primary"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16">
          <Card className="property-card bg-skd-black text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-playfair font-bold mb-4">
                Stay Updated with <span className="skd-gold-text">Market Insights</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Subscribe to our newsletter for the latest real estate trends, 
                investment tips, and exclusive property updates.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                <Input
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Button className="btn-primary whitespace-nowrap">
                  Subscribe Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
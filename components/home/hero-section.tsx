'use client';

import { useState } from 'react';
import { Search, MapPin, Building2, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = () => {
    // Implement search functionality
    console.log('Search:', { searchQuery, propertyType, location });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 parallax-bg"
        style={{
          backgroundImage: `linear-gradient(rgba(11,11,11,0.6), rgba(11,11,11,0.6)), url('https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6">
            Premium Real Estate in
            <span className="block skd-gold-text">YEIDA & Greater Noida</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover exceptional residential plots near Noida Airport, Film City, ICC Stadium & F1 Track. 
            Your gateway to premium investment opportunities.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="btn-primary text-lg px-8 py-4"
              onClick={() => window.location.href = '/property/yeida'}
            >
              <Building2 className="w-5 h-5 mr-2" />
              View YEIDA Residential Plots
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="btn-secondary text-lg px-8 py-4"
              onClick={() => window.location.href = '/projects'}
            >
              <MapPin className="w-5 h-5 mr-2" />
              Explore All Projects
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="hero-search rounded-2xl p-6 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search properties, locations, sectors..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 border-0 focus:ring-2 focus:ring-yellow-500"
                    />
                  </div>
                </div>
                
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="h-12 border-0 focus:ring-2 focus:ring-yellow-500">
                    <SelectValue placeholder="Property Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="residential-plot">Residential Plot</SelectItem>
                    <SelectItem value="commercial-plot">Commercial Plot</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="h-12 border-0 focus:ring-2 focus:ring-yellow-500">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yeida">YEIDA</SelectItem>
                    <SelectItem value="greater-noida">Greater Noida</SelectItem>
                    <SelectItem value="noida">Noida</SelectItem>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="ghaziabad">Ghaziabad</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-yellow-500 text-yellow-600 hover:bg-yellow-50"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Advanced Filters
                </Button>
                
                <Button 
                  onClick={handleSearch}
                  className="btn-primary px-8"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search Properties
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
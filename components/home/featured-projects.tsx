'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Maximize2, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    id: 1,
    name: 'YEIDA Sector 18 Plots',
    location: 'Sector 18, YEIDA',
    price: '₹25 Lakh onwards',
    size: '120-200 sq yards',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.8,
    features: ['Gated Community', '24/7 Security', 'Club House'],
    status: 'Available',
  },
  {
    id: 2,
    name: 'YEIDA Sector 22 Residential',
    location: 'Sector 22, YEIDA',
    price: '₹30 Lakh onwards',
    size: '150-250 sq yards',
    image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.9,
    features: ['Park Facing', 'Corner Plots', 'Wide Roads'],
    status: 'Hot Selling',
  },
  {
    id: 3,
    name: 'YEIDA Sector 29 Premium',
    location: 'Sector 29, YEIDA',
    price: '₹40 Lakh onwards',
    size: '200-300 sq yards',
    image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800',
    rating: 4.7,
    features: ['Metro Connectivity', 'Commercial Hub', 'Schools Nearby'],
    status: 'New Launch',
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Featured <span className="skd-gold-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium YEIDA residential plots 
            with exceptional location advantages and growth potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="property-card group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  width={400}
                  height={250}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge 
                    className={`${
                      project.status === 'Hot Selling' ? 'bg-red-500' :
                      project.status === 'New Launch' ? 'bg-green-500' :
                      'bg-blue-500'
                    } text-white`}
                  >
                    {project.status}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm">{project.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-playfair font-semibold mb-2">
                  {project.name}
                </h3>
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{project.location}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">{project.price}</span>
                    <div className="flex items-center text-muted-foreground">
                      <Maximize2 className="w-4 h-4 mr-1" />
                      <span className="text-sm">{project.size}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {project.features.map((feature) => (
                    <Badge key={feature} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex space-x-2">
                  <Button 
                    asChild 
                    className="flex-1 btn-primary"
                  >
                    <Link href={`/projects/${project.id}`}>
                      View Details
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.location.href = '/contact'}
                  >
                    Enquire
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="btn-primary">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
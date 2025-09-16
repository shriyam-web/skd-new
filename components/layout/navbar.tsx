'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Building2, Map, BookOpen, Image, Users, Briefcase, Phone, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useSession } from 'next-auth/react';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Projects', href: '/projects', icon: Building2 },
  { name: 'Map', href: '/map', icon: Map },
  { name: 'Blog', href: '/blog', icon: BookOpen },
  { name: 'Gallery', href: '/gallery', icon: Image },
  { name: 'About', href: '/about', icon: Users },
  { name: 'Office Bearers', href: '/office-bearers', icon: Users },
  { name: 'Careers @ SKD', href: '/careers', icon: Briefcase },
  { name: 'Contact', href: '/contact', icon: Phone },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-lg border-b' 
        : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gold-gradient rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-black" />
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-playfair font-bold">SKD Propworld</div>
              <div className="text-xs text-muted-foreground">Private Limited</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-accent',
                  pathname === item.href
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary'
                )}
              >
                {item.name}
              </Link>
            ))}
            {session && (
              <Link
                href="/admin"
                className={cn(
                  'px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-accent flex items-center space-x-1',
                  pathname.startsWith('/admin')
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary'
                )}
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className={isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-primary"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md border-t">
          <div className="px-4 py-2 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                  pathname === item.href
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary hover:bg-accent'
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            ))}
            {session && (
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200',
                  pathname.startsWith('/admin')
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary hover:bg-accent'
                )}
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
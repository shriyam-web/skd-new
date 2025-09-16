import Link from 'next/link';
import { Building2, Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const quickLinks = [
  { name: 'Projects', href: '/projects' },
  { name: 'YEIDA Plots', href: '/property/yeida' },
  { name: 'Map', href: '/map' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

const propertyLinks = [
  { name: 'YEIDA Residential Plots', href: '/property/yeida' },
  { name: 'Greater Noida Properties', href: '/property/greater-noida' },
  { name: 'Noida Properties', href: '/property/noida' },
  { name: 'Delhi Properties', href: '/property/delhi' },
  { name: 'Ghaziabad Properties', href: '/property/ghaziabad' },
];

const globalPresence = [
  'India', 'Dubai (UAE)', 'Singapore', 'USA', 'UK', 'Canada'
];

export function Footer() {
  return (
    <footer className="bg-skd-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gold-gradient rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-black" />
              </div>
              <div>
                <div className="text-xl font-playfair font-bold text-white">SKD Propworld</div>
                <div className="text-sm text-gray-400">Private Limited</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading real estate agency specializing in premium residential and investment properties, 
              particularly YEIDA residential plots with global presence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-skd-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-skd-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-skd-gold transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4 text-skd-gold">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4 text-skd-gold">Properties</h3>
            <ul className="space-y-2">
              {propertyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-playfair font-semibold mb-4 text-skd-gold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-skd-gold mt-1 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  7th and 8th Floor, Kaison Square Tower,<br />
                  Alpha 1 Commercial Belt,<br />
                  Greater Noida, Uttar Pradesh
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-skd-gold" />
                <a href="tel:+919091010909" className="text-gray-400 hover:text-white transition-colors text-sm">
                  +91 9091010909
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-skd-gold" />
                <a href="mailto:official.skdproperties@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  official.skdproperties@gmail.com
                </a>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-white">Global Presence</h4>
              <div className="flex flex-wrap gap-1">
                {globalPresence.map((country, index) => (
                  <span key={country} className="text-xs text-gray-400">
                    {country}
                    {index < globalPresence.length - 1 && ', '}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 SKD Propworld Private Limited. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
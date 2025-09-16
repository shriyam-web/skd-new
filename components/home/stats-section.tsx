import { Building2, Users, MapPin, Award } from 'lucide-react';

const stats = [
  {
    icon: Building2,
    number: '500+',
    label: 'Properties Sold',
    description: 'Successful transactions',
  },
  {
    icon: Users,
    number: '1000+',
    label: 'Happy Clients',
    description: 'Satisfied customers',
  },
  {
    icon: MapPin,
    number: '50+',
    label: 'YEIDA Sectors',
    description: 'Coverage area',
  },
  {
    icon: Award,
    number: '15+',
    label: 'Years Experience',
    description: 'In real estate',
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-skd-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Our <span className="skd-gold-text">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Trusted by thousands of clients for premium real estate solutions 
            across YEIDA and Greater Noida region.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gold-gradient rounded-full mb-6">
                <stat.icon className="w-8 h-8 text-black" />
              </div>
              <div className="text-4xl md:text-5xl font-playfair font-bold text-skd-gold mb-2">
                {stat.number}
              </div>
              <div className="text-xl font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-gray-400">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-card-gradient border border-yellow-500/20 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-playfair font-bold mb-4">
              Ready to Invest in Your Future?
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of satisfied investors who chose SKD Propworld for their real estate needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center space-x-2 text-skd-gold">
                <span>📞</span>
                <span className="font-semibold">+91 9091010909</span>
              </div>
              <div className="flex items-center space-x-2 text-skd-gold">
                <span>✉️</span>
                <span className="font-semibold">official.skdproperties@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
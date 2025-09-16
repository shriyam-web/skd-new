import { Plane, Video, Trophy, MapPin, Zap, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Plane,
    title: 'Noida Airport Proximity',
    description: 'Just minutes away from Noida International Airport, ensuring excellent connectivity.',
    color: 'text-blue-500',
  },
  {
    icon: Video,
    title: 'Film City Hub',
    description: 'Close to the upcoming Film City, making it a prime entertainment and media hub.',
    color: 'text-purple-500',
  },
  {
    icon: Trophy,
    title: 'ICC Cricket Stadium',
    description: 'Walking distance from the ICC-approved international cricket stadium.',
    color: 'text-green-500',
  },
  {
    icon: MapPin,
    title: 'F1 Track Access',
    description: 'Direct access to the Formula 1 racing track and motorsports complex.',
    color: 'text-red-500',
  },
  {
    icon: Zap,
    title: 'Yamuna Expressway',
    description: 'Seamless connectivity via Yamuna Expressway for Delhi-NCR access.',
    color: 'text-yellow-500',
  },
  {
    icon: TrendingUp,
    title: 'Investment Potential',
    description: 'High growth potential with upcoming infrastructure and development projects.',
    color: 'text-indigo-500',
  },
];

export function WhyYeida() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Why Choose <span className="skd-gold-text">YEIDA?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            YEIDA (Yamuna Expressway Industrial Development Authority) offers unparalleled 
            connectivity and world-class infrastructure making it the ideal choice for 
            premium residential investments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="property-card p-8 text-center animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-6 ${feature.color}`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-playfair font-semibold mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-4 rounded-2xl shadow-lg">
            <p className="text-lg font-semibold">
              🌟 Prime Location • 📈 High ROI • 🏗️ World-Class Infrastructure
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
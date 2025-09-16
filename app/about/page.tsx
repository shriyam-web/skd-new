import Image from 'next/image';
import { Building2, Users, Globe, Award, Target, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every project and client interaction.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'Transparency and honesty form the foundation of our business.',
  },
  {
    icon: Users,
    title: 'Client-Centric',
    description: 'Our clients\' success and satisfaction are our top priorities.',
  },
  {
    icon: Award,
    title: 'Innovation',
    description: 'We embrace innovative solutions and modern real estate practices.',
  },
];

const globalPresence = [
  'India', 'Dubai (UAE)', 'Singapore', 'USA', 'UK', 'Canada'
];

const milestones = [
  {
    year: '2010',
    title: 'Company Founded',
    description: 'SKD Propworld established with a vision to transform real estate.',
  },
  {
    year: '2015',
    title: 'YEIDA Expansion',
    description: 'Specialized focus on YEIDA residential plots and development.',
  },
  {
    year: '2018',
    title: 'Global Presence',
    description: 'Expanded operations to international markets.',
  },
  {
    year: '2020',
    title: '500+ Properties',
    description: 'Successfully sold over 500 premium properties.',
  },
  {
    year: '2025',
    title: 'Market Leader',
    description: 'Recognized as a leading real estate agency in Greater Noida region.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-skd-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            About <span className="skd-gold-text">SKD Propworld</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Leading real estate agency specializing in premium residential and investment 
            properties with a global presence and commitment to excellence.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Company Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="animate-slide-in-left">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Our <span className="skd-gold-text">Story</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                SKD Propworld Private Limited is a leading real estate agency based in Greater Noida 
                with global presence across India, Dubai (UAE), Singapore, USA, UK, and Canada. 
                Located at 7th & 8th Floor, Kaison Square Tower, Alpha 1 Commercial Belt, Greater Noida, 
                we specialize in premium residential and investment properties—particularly YEIDA residential plots.
              </p>
              <p>
                With over 15 years of experience in the real estate industry, we have built a reputation 
                for excellence, integrity, and client satisfaction. Our deep understanding of the YEIDA 
                region, combined with our global perspective, allows us to provide unparalleled service 
                to our clients.
              </p>
              <p>
                We focus on areas with exceptional growth potential, particularly YEIDA sectors that 
                offer proximity to Noida International Airport, Film City, ICC Cricket Stadium, 
                F1 Racing Track, and direct connectivity via Yamuna Expressway.
              </p>
            </div>
          </div>
          
          <div className="animate-slide-in-right">
            <Image
              src="https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="SKD Propworld Office"
              width={600}
              height={400}
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card className="property-card bg-skd-black text-white">
            <CardContent className="p-8 text-center">
              <Target className="w-12 h-12 text-skd-gold mx-auto mb-6" />
              <h3 className="text-2xl font-playfair font-bold mb-4 text-skd-gold">
                Our Mission
              </h3>
              <p className="text-gray-300 leading-relaxed">
                To provide exceptional real estate services by connecting clients with premium 
                investment opportunities, particularly in high-growth areas like YEIDA, while 
                maintaining the highest standards of integrity and professionalism.
              </p>
            </CardContent>
          </Card>

          <Card className="property-card bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
            <CardContent className="p-8 text-center">
              <Globe className="w-12 h-12 text-black mx-auto mb-6" />
              <h3 className="text-2xl font-playfair font-bold mb-4">
                Our Vision
              </h3>
              <p className="leading-relaxed">
                To be the most trusted and preferred real estate partner globally, 
                known for our expertise in emerging markets and commitment to creating 
                lasting value for our clients and communities.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Our <span className="skd-gold-text">Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our business and define our commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="property-card text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-playfair font-semibold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Global Presence */}
        <div className="mb-20">
          <Card className="property-card bg-muted/30">
            <CardContent className="p-12 text-center">
              <Globe className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-playfair font-bold mb-6">
                Global <span className="skd-gold-text">Presence</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                With operations spanning across multiple countries, we serve clients 
                worldwide while maintaining our expertise in the Indian real estate market.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                {globalPresence.map((country) => (
                  <div
                    key={country}
                    className="bg-primary text-black px-6 py-3 rounded-full font-semibold"
                  >
                    {country}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Company Milestones */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Our <span className="skd-gold-text">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Key milestones that have shaped our growth and success over the years.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  } animate-fade-in`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <Card className="property-card">
                      <CardContent className="p-6">
                        <div className="text-2xl font-playfair font-bold text-primary mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-lg font-semibold mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <Card className="property-card bg-skd-black text-white">
          <CardContent className="p-12 text-center">
            <Building2 className="w-16 h-16 text-skd-gold mx-auto mb-6" />
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Get in <span className="skd-gold-text">Touch</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="font-semibold mb-2 text-skd-gold">Address</h3>
                <p className="text-gray-300 text-sm">
                  7th and 8th Floor, Kaison Square Tower,<br />
                  Alpha 1 Commercial Belt,<br />
                  Greater Noida, Uttar Pradesh
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2 text-skd-gold">Contact</h3>
                <p className="text-gray-300 text-sm">
                  Phone: +91 9091010909<br />
                  Email: official.skdproperties@gmail.com
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2 text-skd-gold">Business Hours</h3>
                <p className="text-gray-300 text-sm">
                  Monday - Saturday: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
import Image from 'next/image';
import { Mail, Phone, Linkedin, Award, Users, Building2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const officeBearers = [
  {
    id: 1,
    name: 'Pawan Mishra',
    position: 'Managing Director',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'With over 15 years of experience in real estate, Pawan Mishra leads SKD Propworld with vision and expertise. He specializes in YEIDA development projects and has been instrumental in establishing the company\'s global presence. His deep understanding of market dynamics and client needs has driven the company\'s success in premium residential plot sales.',
    email: 'pawan.mishra@skdpropworld.com',
    phone: '+91 9091010909',
    linkedin: '#',
    achievements: [
      'Led 500+ successful property transactions',
      'Established global presence in 6 countries',
      'Expert in YEIDA residential development',
      'Real Estate Excellence Award 2023'
    ],
    experience: '15+ Years',
    specialization: 'YEIDA Development & Investment Strategy',
  },
  {
    id: 2,
    name: 'Mrs. Aarti Mishra',
    position: 'Director',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Mrs. Aarti Mishra brings exceptional leadership and strategic vision to SKD Propworld. With her extensive background in business development and client relations, she has been pivotal in expanding the company\'s operations and maintaining high standards of customer satisfaction. Her expertise in international markets has helped establish SKD Propworld\'s global footprint.',
    email: 'aarti.mishra@skdpropworld.com',
    phone: '+91 9091010908',
    linkedin: '#',
    achievements: [
      'Spearheaded international expansion',
      'Built strong client relationship programs',
      'Women in Real Estate Leadership Award',
      'Established premium service standards'
    ],
    experience: '12+ Years',
    specialization: 'International Markets & Client Relations',
  },
];

const companyStats = [
  {
    icon: Building2,
    number: '500+',
    label: 'Properties Sold',
  },
  {
    icon: Users,
    number: '1000+',
    label: 'Happy Clients',
  },
  {
    icon: Award,
    number: '15+',
    label: 'Years Experience',
  },
];

export default function OfficeBearersPage() {
  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-skd-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Our <span className="skd-gold-text">Leadership Team</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Meet the visionary leaders who drive SKD Propworld's success and 
            commitment to excellence in real estate services.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Leadership Profiles */}
        <div className="space-y-16">
          {officeBearers.map((bearer, index) => (
            <div
              key={bearer.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''} animate-slide-in-left`}>
                <Card className="property-card overflow-hidden">
                  <div className="relative">
                    <Image
                      src={bearer.image}
                      alt={bearer.name}
                      width={500}
                      height={600}
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <h3 className="text-2xl font-playfair font-bold text-white mb-1">
                        {bearer.name}
                      </h3>
                      <p className="text-skd-gold font-semibold">
                        {bearer.position}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} animate-slide-in-right space-y-6`}>
                <div>
                  <h2 className="text-3xl font-playfair font-bold mb-2">
                    {bearer.name}
                  </h2>
                  <p className="text-xl text-primary font-semibold mb-4">
                    {bearer.position}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {bearer.bio}
                  </p>
                </div>

                {/* Experience & Specialization */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="property-card bg-muted/30">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-primary mb-2">Experience</h4>
                      <p className="text-sm">{bearer.experience}</p>
                    </CardContent>
                  </Card>
                  <Card className="property-card bg-muted/30">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-primary mb-2">Specialization</h4>
                      <p className="text-sm">{bearer.specialization}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="font-semibold mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {bearer.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start">
                        <Award className="w-4 h-4 text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" className="btn-secondary">
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                  <Button variant="outline" size="sm" className="btn-secondary">
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm" className="btn-secondary">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Stats */}
        <div className="mt-20">
          <Card className="property-card bg-skd-black text-white">
            <CardContent className="p-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-playfair font-bold mb-4">
                  Leadership <span className="skd-gold-text">Impact</span>
                </h2>
                <p className="text-gray-300 max-w-2xl mx-auto">
                  Under their visionary leadership, SKD Propworld has achieved 
                  remarkable milestones and continues to set new standards in real estate.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {companyStats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="text-center animate-fade-in"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <stat.icon className="w-12 h-12 text-skd-gold mx-auto mb-4" />
                    <div className="text-4xl font-playfair font-bold text-skd-gold mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-300">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leadership Message */}
        <div className="mt-16">
          <Card className="property-card bg-gradient-to-r from-yellow-400 to-yellow-600 text-black">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-playfair font-bold mb-6">
                A Message from Our Leadership
              </h2>
              <blockquote className="text-lg italic mb-6 max-w-4xl mx-auto leading-relaxed">
                "At SKD Propworld, we believe that real estate is not just about properties—it's about 
                building dreams, creating communities, and securing futures. Our commitment to excellence, 
                integrity, and client satisfaction drives everything we do. We are proud to be your 
                trusted partners in your real estate journey."
              </blockquote>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="text-center">
                  <div className="font-semibold">Pawan Mishra</div>
                  <div className="text-sm opacity-80">Managing Director</div>
                </div>
                <div className="hidden sm:block w-px h-8 bg-black/20"></div>
                <div className="text-center">
                  <div className="font-semibold">Mrs. Aarti Mishra</div>
                  <div className="text-sm opacity-80">Director</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
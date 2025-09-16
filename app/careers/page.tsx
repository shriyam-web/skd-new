'use client';

import { useState } from 'react';
import { Briefcase, MapPin, Clock, Users, Upload, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const jobOpenings = [
  {
    id: 1,
    title: 'Senior Real Estate Consultant',
    department: 'Sales',
    location: 'Greater Noida',
    type: 'Full-time',
    experience: '3-5 years',
    description: 'Lead YEIDA residential plot sales and client relationship management. Expertise in real estate market analysis and customer consultation required.',
    requirements: [
      'Bachelor\'s degree in Business or related field',
      '3+ years real estate sales experience',
      'Strong communication and negotiation skills',
      'Knowledge of YEIDA/Greater Noida market preferred',
      'Valid driving license'
    ],
    benefits: [
      'Competitive salary + commission',
      'Health insurance',
      'Performance bonuses',
      'Career growth opportunities'
    ],
  },
  {
    id: 2,
    title: 'Marketing Executive',
    department: 'Marketing',
    location: 'Greater Noida',
    type: 'Full-time',
    experience: '2-4 years',
    description: 'Develop and execute marketing strategies for YEIDA projects. Manage digital marketing campaigns and brand promotion activities.',
    requirements: [
      'Bachelor\'s degree in Marketing or related field',
      '2+ years marketing experience',
      'Digital marketing expertise',
      'Creative thinking and analytical skills',
      'Proficiency in marketing tools and software'
    ],
    benefits: [
      'Competitive salary',
      'Health insurance',
      'Professional development',
      'Flexible working hours'
    ],
  },
  {
    id: 3,
    title: 'Business Development Manager',
    department: 'Business Development',
    location: 'Greater Noida',
    type: 'Full-time',
    experience: '5-7 years',
    description: 'Drive business growth through strategic partnerships and new market development. Focus on expanding YEIDA project portfolio.',
    requirements: [
      'MBA or equivalent qualification',
      '5+ years business development experience',
      'Strong leadership and strategic thinking',
      'Real estate industry knowledge',
      'Excellent presentation skills'
    ],
    benefits: [
      'Executive salary package',
      'Health insurance for family',
      'Performance incentives',
      'Leadership development programs'
    ],
  },
];

const benefits = [
  {
    icon: Users,
    title: 'Great Team Culture',
    description: 'Work with passionate professionals in a collaborative environment.',
  },
  {
    icon: Briefcase,
    title: 'Career Growth',
    description: 'Clear career progression paths and skill development opportunities.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Modern office in Alpha 1 Commercial Belt, Greater Noida.',
  },
  {
    icon: Clock,
    title: 'Work-Life Balance',
    description: 'Flexible working arrangements and comprehensive benefits.',
  },
];

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: '',
    resume: null as File | null,
  });

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle application submission
    console.log('Application submitted:', applicationData);
    // Reset form
    setApplicationData({
      name: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      coverLetter: '',
      resume: null,
    });
    alert('Application submitted successfully!');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setApplicationData({
      ...applicationData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setApplicationData({
        ...applicationData,
        resume: e.target.files[0],
      });
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-skd-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
            Careers @ <span className="skd-gold-text">SKD Propworld</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join our dynamic team and build a rewarding career in real estate. 
            We offer exciting opportunities for growth and professional development.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Why Join Us */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Why Choose <span className="skd-gold-text">SKD Propworld?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Be part of a leading real estate company with global presence and 
              commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card
                key={benefit.title}
                className="property-card text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <benefit.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-playfair font-semibold mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Job Openings */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6">
              Current <span className="skd-gold-text">Openings</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore exciting career opportunities and find the perfect role for your skills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {jobOpenings.map((job, index) => (
              <Card
                key={job.id}
                className="property-card animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-playfair mb-2">
                        {job.title}
                      </CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant="outline">{job.type}</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {job.experience}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {job.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Requirements:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {job.requirements.slice(0, 3).map((req, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        className="flex-1 btn-primary"
                        onClick={() => setSelectedJob(job.id)}
                      >
                        Apply Now
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="mb-16">
          <Card className="property-card max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl font-playfair text-center">
                Apply for a Position
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleApplicationSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={applicationData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={applicationData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={applicationData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="position" className="block text-sm font-medium mb-2">
                      Position Applied For *
                    </label>
                    <Select value={applicationData.position} onValueChange={(value) => setApplicationData({...applicationData, position: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select position" />
                      </SelectTrigger>
                      <SelectContent>
                        {jobOpenings.map((job) => (
                          <SelectItem key={job.id} value={job.title}>
                            {job.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium mb-2">
                    Years of Experience *
                  </label>
                  <Select value={applicationData.experience} onValueChange={(value) => setApplicationData({...applicationData, experience: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">0-1 years</SelectItem>
                      <SelectItem value="2-3">2-3 years</SelectItem>
                      <SelectItem value="4-5">4-5 years</SelectItem>
                      <SelectItem value="6-10">6-10 years</SelectItem>
                      <SelectItem value="10+">10+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label htmlFor="resume" className="block text-sm font-medium mb-2">
                    Resume/CV *
                  </label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mb-4">
                      PDF, DOC, DOCX (Max 5MB)
                    </p>
                    <Input
                      id="resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('resume')?.click()}
                    >
                      Choose File
                    </Button>
                    {applicationData.resume && (
                      <p className="text-sm text-primary mt-2">
                        Selected: {applicationData.resume.name}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="coverLetter" className="block text-sm font-medium mb-2">
                    Cover Letter
                  </label>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={applicationData.coverLetter}
                    onChange={handleInputChange}
                    placeholder="Tell us why you're interested in this position..."
                    rows={5}
                  />
                </div>

                <Button type="submit" className="w-full btn-primary">
                  <Send className="w-5 h-5 mr-2" />
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Company Culture */}
        <Card className="property-card bg-skd-black text-white">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-playfair font-bold mb-6">
              Our <span className="skd-gold-text">Culture</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-3xl mx-auto leading-relaxed">
              At SKD Propworld, we foster an environment of innovation, collaboration, and growth. 
              Our team members are our greatest asset, and we invest in their success through 
              continuous learning opportunities, competitive benefits, and a supportive work culture.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-playfair font-bold text-skd-gold mb-2">50+</div>
                <div className="text-gray-300">Team Members</div>
              </div>
              <div>
                <div className="text-3xl font-playfair font-bold text-skd-gold mb-2">15+</div>
                <div className="text-gray-300">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-playfair font-bold text-skd-gold mb-2">6</div>
                <div className="text-gray-300">Global Offices</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
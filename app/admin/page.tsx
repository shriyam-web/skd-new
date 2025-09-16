'use client';

import { useState } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Shield, Users, FileText, Briefcase, Building2, BarChart3, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Mock data for demo
const mockLeads = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 9876543210',
    source: 'Contact Form',
    project: 'YEIDA Sector 18',
    status: 'New',
    date: '2025-01-15',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 9876543211',
    source: 'Project Inquiry',
    project: 'YEIDA Sector 22',
    status: 'Contacted',
    date: '2025-01-14',
  },
  {
    id: 3,
    name: 'Amit Gupta',
    email: 'amit.gupta@email.com',
    phone: '+91 9876543212',
    source: 'Map View',
    project: 'YEIDA Sector 29',
    status: 'Qualified',
    date: '2025-01-13',
  },
];

const mockApplications = [
  {
    id: 1,
    name: 'Sunita Verma',
    email: 'sunita.verma@email.com',
    phone: '+91 9876543213',
    position: 'Senior Real Estate Consultant',
    experience: '4-5 years',
    status: 'Under Review',
    date: '2025-01-12',
  },
  {
    id: 2,
    name: 'Vikash Singh',
    email: 'vikash.singh@email.com',
    phone: '+91 9876543214',
    position: 'Marketing Executive',
    experience: '2-3 years',
    status: 'Interview Scheduled',
    date: '2025-01-11',
  },
];

const mockNews = [
  {
    id: 1,
    title: 'YEIDA Announces New Infrastructure Development Plan',
    summary: 'Major infrastructure projects including metro connectivity and road widening approved for YEIDA sectors.',
    status: 'Published',
    date: '2025-01-15',
  },
  {
    id: 2,
    title: 'Noida International Airport Construction Update',
    summary: 'Airport construction is on track for completion by 2025, boosting property values in surrounding areas.',
    status: 'Draft',
    date: '2025-01-12',
  },
];

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // Demo login credentials
  const demoCredentials = {
    email: 'admin@skdpropworld.com',
    password: 'SKD@Demo2025',
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check demo credentials
    if (loginData.email === demoCredentials.email && loginData.password === demoCredentials.password) {
      // In a real app, this would use NextAuth signIn
      // For demo purposes, we'll simulate login
      alert('Login successful! (Demo mode)');
      // You would typically call signIn here
    } else {
      alert('Invalid credentials. Please use demo credentials:\nEmail: admin@skdpropworld.com\nPassword: SKD@Demo2025');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  // Show login form if not authenticated
  if (status === 'loading') {
    return (
      <div className="min-h-screen pt-20 bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Login form
  const LoginForm = () => (
    <div className="min-h-screen pt-20 bg-background flex items-center justify-center">
      <Card className="property-card w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-black" />
          </div>
          <CardTitle className="text-2xl font-playfair">Admin Login</CardTitle>
          <p className="text-muted-foreground">Access SKD Propworld Admin Dashboard</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={loginData.email}
                onChange={handleInputChange}
                placeholder="admin@skdpropworld.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={loginData.password}
                onChange={handleInputChange}
                placeholder="Enter password"
              />
            </div>
            <Button type="submit" className="w-full btn-primary">
              <Shield className="w-4 h-4 mr-2" />
              Login to Dashboard
            </Button>
          </form>
          
          <div className="mt-6 p-4 bg-muted/30 rounded-lg">
            <h4 className="font-semibold mb-2">Demo Credentials:</h4>
            <p className="text-sm text-muted-foreground">
              Email: admin@skdpropworld.com<br />
              Password: SKD@Demo2025
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  // For demo purposes, show login form initially
  if (!session && (loginData.email !== demoCredentials.email || loginData.password !== demoCredentials.password)) {
    return <LoginForm />;
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-playfair font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage SKD Propworld operations</p>
          </div>
          <Button variant="outline" onClick={() => signOut()}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="property-card">
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {[
                    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                    { id: 'leads', label: 'Leads', icon: Users },
                    { id: 'applications', label: 'Career Applications', icon: Briefcase },
                    { id: 'news', label: 'SKD News', icon: FileText },
                    { id: 'projects', label: 'Projects', icon: Building2 },
                    { id: 'settings', label: 'Settings', icon: Settings },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === item.id
                          ? 'bg-primary text-black'
                          : 'hover:bg-muted'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="property-card">
                    <CardContent className="p-6 text-center">
                      <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockLeads.length}</div>
                      <div className="text-sm text-muted-foreground">Total Leads</div>
                    </CardContent>
                  </Card>
                  <Card className="property-card">
                    <CardContent className="p-6 text-center">
                      <Briefcase className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockApplications.length}</div>
                      <div className="text-sm text-muted-foreground">Applications</div>
                    </CardContent>
                  </Card>
                  <Card className="property-card">
                    <CardContent className="p-6 text-center">
                      <FileText className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{mockNews.length}</div>
                      <div className="text-sm text-muted-foreground">News Articles</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="property-card">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">New lead from Rajesh Kumar</span>
                        <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Career application submitted</span>
                        <span className="text-xs text-muted-foreground ml-auto">4 hours ago</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">News article published</span>
                        <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'leads' && (
              <Card className="property-card">
                <CardHeader>
                  <CardTitle>Lead Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockLeads.map((lead) => (
                      <div key={lead.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{lead.name}</h3>
                            <p className="text-sm text-muted-foreground">{lead.email}</p>
                          </div>
                          <Badge variant={lead.status === 'New' ? 'default' : 'secondary'}>
                            {lead.status}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Phone: </span>
                            {lead.phone}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Source: </span>
                            {lead.source}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Project: </span>
                            {lead.project}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date: </span>
                            {lead.date}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'applications' && (
              <Card className="property-card">
                <CardHeader>
                  <CardTitle>Career Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockApplications.map((app) => (
                      <div key={app.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{app.name}</h3>
                            <p className="text-sm text-muted-foreground">{app.position}</p>
                          </div>
                          <Badge variant="outline">{app.status}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Email: </span>
                            {app.email}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Phone: </span>
                            {app.phone}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Experience: </span>
                            {app.experience}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Applied: </span>
                            {app.date}
                          </div>
                        </div>
                        <div className="mt-3">
                          <Button size="sm" className="btn-primary mr-2">
                            Download Resume
                          </Button>
                          <Button size="sm" variant="outline">
                            Schedule Interview
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'news' && (
              <Card className="property-card">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>SKD News Management</CardTitle>
                    <Button className="btn-primary">Add News</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockNews.map((news) => (
                      <div key={news.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{news.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{news.summary}</p>
                          </div>
                          <Badge variant={news.status === 'Published' ? 'default' : 'secondary'}>
                            {news.status}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center mt-3">
                          <span className="text-xs text-muted-foreground">{news.date}</span>
                          <div className="space-x-2">
                            <Button size="sm" variant="outline">Edit</Button>
                            <Button size="sm" variant="outline">
                              {news.status === 'Published' ? 'Unpublish' : 'Publish'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'projects' && (
              <Card className="property-card">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Project Management</CardTitle>
                    <Button className="btn-primary">Add Project</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Manage YEIDA residential plots and project listings here.
                  </p>
                </CardContent>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card className="property-card">
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    System settings and configuration options.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Heart, Zap } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower farmers with knowledge, resources, and connections that drive sustainable agricultural practices and economic prosperity.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a supportive network where farmers, experts, and enthusiasts collaborate for mutual growth and success.',
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description: 'Promoting eco-friendly farming methods that protect our planet while ensuring food security for future generations.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Leveraging modern technology and traditional wisdom to revolutionize farming practices and increase productivity.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                About FarmConnect
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're dedicated to building a thriving agricultural community where knowledge,
              innovation, and sustainability come together to create a better future for farming.
            </p>
          </div>

          {/* Story Section */}
          <Card className="shadow-[var(--shadow-medium)]">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  FarmConnect was born from a simple observation: farmers are the backbone of our society,
                  yet they often lack access to the resources, expertise, and community support they need
                  to thrive in an ever-changing agricultural landscape.
                </p>
                <p>
                  Founded in 2024, our platform bridges the gap between traditional farming wisdom and
                  modern agricultural innovation. We bring together farmers, agricultural experts, and
                  passionate supporters to create a vibrant ecosystem of knowledge sharing and mutual support.
                </p>
                <p>
                  Today, we're proud to serve thousands of farmers worldwide, providing them with the tools,
                  resources, and connections they need to build sustainable, profitable farming operations
                  while protecting our planet for future generations.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="hover:shadow-[var(--shadow-medium)] transition-shadow group"
              >
                <CardContent className="p-8">
                  <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit mb-4 group-hover:scale-110 transition-transform">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Impact Stats */}
          <Card className="shadow-[var(--shadow-medium)] bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: '10,000+', label: 'Farmers' },
                  { value: '500+', label: 'Resources' },
                  { value: '150+', label: 'Experts' },
                  { value: '95%', label: 'Success Rate' },
                ].map((stat, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;

import Hero from '@/components/Hero';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { BookOpen, Users, MessageSquare, ArrowRight, TrendingUp, Shield, Sprout } from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Resource Library',
      description: 'Access comprehensive guides, articles, and educational materials on sustainable farming practices.',
      link: '/resources',
      color: 'text-primary',
    },
    {
      icon: Users,
      title: 'Expert Network',
      description: 'Connect with certified agricultural experts for personalized advice and guidance.',
      link: '/experts',
      color: 'text-secondary',
    },
    {
      icon: MessageSquare,
      title: 'Community Forum',
      description: 'Share experiences, ask questions, and learn from fellow farmers worldwide.',
      link: '/community',
      color: 'text-accent',
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Increase Productivity',
      description: 'Learn modern techniques to boost your crop yields and farm efficiency.',
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Get expert advice on weather patterns, pest control, and crop protection.',
    },
    {
      icon: Sprout,
      title: 'Sustainable Practices',
      description: 'Adopt eco-friendly methods that protect the environment and ensure long-term success.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Hero />

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Everything You Need to Succeed
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools and support for modern farming
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover:shadow-[var(--shadow-strong)] transition-all hover:-translate-y-2 group"
            >
              <CardContent className="p-8 space-y-4">
                <div className={`p-4 bg-primary/10 rounded-lg ${feature.color} w-fit group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                <Link to={feature.link}>
                  <Button variant="link" className="p-0 gap-2 group/btn">
                    Explore
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose FarmConnect?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering farmers with knowledge, support, and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-lg shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-shadow space-y-4"
              >
                <div className="p-3 bg-primary/10 rounded-lg text-primary w-fit">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Card className="shadow-[var(--shadow-strong)] bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border-2 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Farming?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of farmers who are already benefiting from our platform
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/register">
                <Button variant="hero" size="lg" className="gap-2">
                  Get Started Free
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;

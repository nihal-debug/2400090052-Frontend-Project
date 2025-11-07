import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/farm-hero.jpg';
const Hero = () => {
  const stats = [{
    icon: Users,
    value: '10K+',
    label: 'Farmers Connected'
  }, {
    icon: BookOpen,
    value: '500+',
    label: 'Resources Available'
  }, {
    icon: Leaf,
    value: '95%',
    label: 'Success Rate'
  }];
  return <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0" style={{
      backgroundImage: `url(${heroImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
              <Leaf className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent-foreground">
                Empowering Sustainable Agriculture
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mx-0 text-6xl">Growing  Together,</span>
              <br />
              <span className="text-foreground">Thriving Forever</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Connect with experts, access vital resources, and join a thriving community
              dedicated to sustainable farming practices and agricultural excellence.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/register">
                <Button variant="hero" size="lg" className="group">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/resources">
                <Button variant="outline" size="lg">
                  Explore Resources
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {stats.map((stat, index) => <div key={index} className="space-y-2 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-[var(--shadow-medium)] transition-shadow">
                  <stat.icon className="h-6 w-6 text-primary" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>)}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>;
};
export default Hero;
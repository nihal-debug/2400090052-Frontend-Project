import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, Star, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Expert {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  description: string;
  avatar?: string;
  verified: boolean;
}

const Experts = () => {
  const [experts, setExperts] = useState<Expert[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const savedExperts = localStorage.getItem('farmExperts');
    if (savedExperts) {
      setExperts(JSON.parse(savedExperts));
    } else {
      const mockExperts: Expert[] = [
        {
          id: '1',
          name: 'Dr. Sarah Martinez',
          specialty: 'Soil Science',
          rating: 4.9,
          reviews: 127,
          description: 'Expert in soil health, crop nutrition, and sustainable farming practices with 15+ years of experience.',
          verified: true,
        },
        {
          id: '2',
          name: 'John Thompson',
          specialty: 'Organic Farming',
          rating: 4.8,
          reviews: 98,
          description: 'Certified organic farming consultant specializing in pest management and organic certification.',
          verified: true,
        },
        {
          id: '3',
          name: 'Dr. Priya Patel',
          specialty: 'Water Management',
          rating: 4.9,
          reviews: 143,
          description: 'Irrigation specialist with expertise in water conservation and precision agriculture technologies.',
          verified: true,
        },
        {
          id: '4',
          name: 'Michael Chen',
          specialty: 'Crop Genetics',
          rating: 4.7,
          reviews: 85,
          description: 'Agricultural geneticist focused on developing climate-resistant crop varieties.',
          verified: true,
        },
      ];
      setExperts(mockExperts);
      localStorage.setItem('farmExperts', JSON.stringify(mockExperts));
    }
  }, []);

  const handleContact = (expert: Expert) => {
    toast({
      title: 'Contact Request Sent',
      description: `Your message has been sent to ${expert.name}. They will respond shortly.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Agricultural Experts
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with certified professionals to get personalized advice for your farming needs
            </p>
          </div>

          {/* Experts Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {experts.map((expert) => (
              <Card
                key={expert.id}
                className="hover:shadow-[var(--shadow-medium)] transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16 border-2 border-primary">
                      <AvatarImage src={expert.avatar} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                        {expert.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle>{expert.name}</CardTitle>
                        {expert.verified && (
                          <Award className="h-5 w-5 text-accent fill-accent" />
                        )}
                      </div>
                      <Badge variant="secondary" className="mt-1">
                        {expert.specialty}
                      </Badge>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-accent fill-accent" />
                          <span className="text-sm font-medium">{expert.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          ({expert.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {expert.description}
                  </CardDescription>
                  <Button
                    onClick={() => handleContact(expert)}
                    variant="default"
                    className="w-full gap-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Contact Expert
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experts;

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, BookOpen, Video, FileText, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'article' | 'video' | 'pdf' | 'guide';
  date: string;
}

const Resources = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API call - load from local storage or use mock data
    const savedResources = localStorage.getItem('farmResources');
    if (savedResources) {
      setResources(JSON.parse(savedResources));
    } else {
      const mockResources: Resource[] = [
        {
          id: '1',
          title: 'Sustainable Farming Practices',
          description: 'Learn about eco-friendly farming methods that increase yield while protecting the environment.',
          category: 'Sustainability',
          type: 'article',
          date: '2024-01-15',
        },
        {
          id: '2',
          title: 'Crop Rotation Guide',
          description: 'Comprehensive guide on planning and implementing effective crop rotation strategies.',
          category: 'Crop Management',
          type: 'pdf',
          date: '2024-01-10',
        },
        {
          id: '3',
          title: 'Modern Irrigation Techniques',
          description: 'Video tutorial on water-efficient irrigation systems for various crop types.',
          category: 'Water Management',
          type: 'video',
          date: '2024-01-05',
        },
        {
          id: '4',
          title: 'Organic Pest Control',
          description: 'Natural methods to protect your crops without harmful chemicals.',
          category: 'Pest Management',
          type: 'guide',
          date: '2024-01-01',
        },
      ];
      setResources(mockResources);
      localStorage.setItem('farmResources', JSON.stringify(mockResources));
    }
  }, []);

  const categories = ['all', ...Array.from(new Set(resources.map((r) => r.category)))];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: Resource['type']) => {
    switch (type) {
      case 'article':
        return <BookOpen className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'guide':
        return <BookOpen className="h-5 w-5" />;
    }
  };

  const handleDownload = (resource: Resource) => {
    toast({
      title: 'Download Started',
      description: `Downloading "${resource.title}"`,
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
                Resource Library
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access comprehensive guides, articles, and tools to enhance your farming knowledge
            </p>
          </div>

          {/* Search and Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="capitalize"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card
                key={resource.id}
                className="hover:shadow-[var(--shadow-medium)] transition-shadow cursor-pointer group"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:scale-110 transition-transform">
                      {getTypeIcon(resource.type)}
                    </div>
                    <Badge variant="secondary">{resource.category}</Badge>
                  </div>
                  <CardTitle className="mt-4">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{resource.date}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDownload(resource)}
                      className="gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Access
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;

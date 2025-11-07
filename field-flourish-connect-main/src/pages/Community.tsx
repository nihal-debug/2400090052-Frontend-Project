import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, ThumbsUp, Share2, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useApp } from '@/contexts/AppContext';

interface Post {
  id: string;
  author: string;
  role: string;
  content: string;
  category: string;
  likes: number;
  comments: number;
  timestamp: string;
}

const Community = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const { toast } = useToast();
  const { user } = useApp();

  useEffect(() => {
    const savedPosts = localStorage.getItem('communityPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      const mockPosts: Post[] = [
        {
          id: '1',
          author: 'Sarah Martinez',
          role: 'Expert',
          content: 'Just published a new guide on composting techniques! Check out the Resources section for sustainable soil management tips.',
          category: 'Sustainability',
          likes: 45,
          comments: 12,
          timestamp: '2 hours ago',
        },
        {
          id: '2',
          author: 'James Wilson',
          role: 'Farmer',
          content: 'Looking for advice on dealing with early season frost. Any recommendations for protective measures?',
          category: 'Weather',
          likes: 23,
          comments: 18,
          timestamp: '5 hours ago',
        },
        {
          id: '3',
          author: 'Dr. Priya Patel',
          role: 'Expert',
          content: 'Excited to share that our new drip irrigation system is showing 40% water savings! Happy to answer questions.',
          category: 'Technology',
          likes: 67,
          comments: 24,
          timestamp: '1 day ago',
        },
      ];
      setPosts(mockPosts);
      localStorage.setItem('communityPosts', JSON.stringify(mockPosts));
    }
  }, []);

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please login to create a post.',
        variant: 'destructive',
      });
      return;
    }

    const post: Post = {
      id: Date.now().toString(),
      author: user.name,
      role: user.role || 'Public',
      content: newPost,
      category: 'General',
      likes: 0,
      comments: 0,
      timestamp: 'Just now',
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('communityPosts', JSON.stringify(updatedPosts));
    setNewPost('');
    
    toast({
      title: 'Post Created',
      description: 'Your post has been shared with the community.',
    });
  };

  const handleLike = (postId: string) => {
    const updatedPosts = posts.map(post =>
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
    localStorage.setItem('communityPosts', JSON.stringify(updatedPosts));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Community Forum
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Share experiences, ask questions, and connect with fellow farmers and experts
            </p>
          </div>

          {/* Create Post */}
          <Card className="shadow-[var(--shadow-soft)]">
            <CardHeader>
              <CardTitle>Share with the Community</CardTitle>
              <CardDescription>Post questions, insights, or experiences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="What's on your mind?"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[100px] resize-none"
              />
              <Button onClick={handlePostSubmit} className="gap-2">
                <Send className="h-4 w-4" />
                Post
              </Button>
            </CardContent>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="hover:shadow-[var(--shadow-medium)] transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12 border-2 border-primary">
                      <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                        {post.author.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{post.author}</h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {post.role}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                          </div>
                        </div>
                        <Badge variant="outline">{post.category}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-foreground">{post.content}</p>
                  
                  <div className="flex items-center gap-6 pt-4 border-t border-border">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id)}
                      className="gap-2"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageSquare className="h-4 w-4" />
                      {post.comments}
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Share2 className="h-4 w-4" />
                      Share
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

export default Community;

import React, { useState } from 'react';
import PageHero from './PageHero';
import { Camera, Image, Video, FileText, Smile, MoreHorizontal, Heart, MessageCircle, Share, Send, ThumbsUp, Award, Briefcase, TrendingUp, Users, Globe, MapPin, Calendar, Eye, Bookmark, Flag } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Post {
  id: string;
  author: {
    name: string;
    title: string;
    avatar: string;
    company?: string;
    verified?: boolean;
  };
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  isBookmarked: boolean;
  type: 'text' | 'image' | 'article' | 'job' | 'achievement';
  engagement?: {
    views: number;
    clickThroughRate: number;
  };
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
    title: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
}

const SocialFeedPage: React.FC = () => {
  const { user } = useAuth();
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');

  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        name: 'Alex Chen',
        title: 'Software Engineering Manager',
        avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        company: 'Google',
        verified: true
      },
      content: 'Excited to share that our team just launched a new feature that improves user experience by 40%! 🚀\n\nThe journey from concept to deployment taught us valuable lessons about:\n• Cross-functional collaboration\n• User-centered design\n• Iterative development\n\nProud of what we accomplished together. #ProductDevelopment #TeamWork #Innovation',
      timestamp: '2h',
      likes: 156,
      comments: 23,
      shares: 12,
      isLiked: false,
      isBookmarked: false,
      type: 'text',
      engagement: {
        views: 2340,
        clickThroughRate: 6.7
      }
    },
    {
      id: '2',
      author: {
        name: 'Maria Rodriguez',
        title: 'UX Research Lead',
        avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        company: 'Spotify',
        verified: true
      },
      content: 'Just finished an incredible user research session! 🎧\n\nThe insights we gained will shape our next quarter\'s roadmap. Sometimes the best solutions come from simply listening to your users.\n\nKey takeaways:\n• Users want more personalized experiences\n• Mobile-first design is crucial\n• Accessibility should be built-in, not bolted-on\n\n#UserResearch #ProductStrategy #Design',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop',
      timestamp: '4h',
      likes: 89,
      comments: 15,
      shares: 7,
      isLiked: true,
      isBookmarked: true,
      type: 'image',
      engagement: {
        views: 1890,
        clickThroughRate: 4.7
      }
    },
    {
      id: '3',
      author: {
        name: 'David Kim',
        title: 'Frontend Developer',
        avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        company: 'Airbnb',
        verified: false
      },
      content: 'React 18 has been a game-changer for our application performance! ⚛️\n\nThe concurrent features have reduced our loading times by 60%. Here\'s what we learned during the migration process:\n\n1. Automatic batching improved state updates\n2. Suspense boundaries enhanced user experience\n3. useTransition helped with heavy computations\n\nHappy to share more details if anyone is interested in migrating their React apps!\n\n#React #WebDevelopment #Performance',
      timestamp: '1d',
      likes: 234,
      comments: 45,
      shares: 28,
      isLiked: false,
      isBookmarked: false,
      type: 'article',
      engagement: {
        views: 4560,
        clickThroughRate: 5.1
      }
    },
    {
      id: '4',
      author: {
        name: 'Sarah Johnson',
        title: 'Senior Product Designer',
        avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        company: 'TechCorp',
        verified: false
      },
      content: '🎉 Thrilled to announce that I\'ve been promoted to Senior Product Designer!\n\nThis journey has been incredible - from junior designer to leading design for our flagship product. Grateful for the amazing mentors and teammates who supported me along the way.\n\nLooking forward to the new challenges ahead and continuing to create meaningful user experiences.\n\n#CareerGrowth #ProductDesign #Grateful',
      timestamp: '2d',
      likes: 67,
      comments: 18,
      shares: 5,
      isLiked: true,
      isBookmarked: false,
      type: 'achievement',
      engagement: {
        views: 1230,
        clickThroughRate: 5.4
      }
    }
  ]);

  const [comments] = useState<Record<string, Comment[]>>({
    '1': [
      {
        id: 'c1',
        author: {
          name: 'Jennifer Liu',
          avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          title: 'Product Manager at Meta'
        },
        content: 'Congratulations on the launch! Would love to hear more about your collaboration process.',
        timestamp: '1h',
        likes: 5,
        isLiked: false
      },
      {
        id: 'c2',
        author: {
          name: 'Michael Torres',
          avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          title: 'Senior Developer at Netflix'
        },
        content: 'Amazing results! 40% improvement is huge. What metrics did you use to measure UX improvement?',
        timestamp: '45m',
        likes: 3,
        isLiked: true
      }
    ]
  });

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: {
        name: user?.userType === 'job-seeker' 
          ? `${(user?.profile as any)?.firstName} ${(user?.profile as any)?.lastName}`
          : (user?.profile as any)?.companyName,
        title: user?.userType === 'job-seeker' 
          ? (user?.profile as any)?.title
          : (user?.profile as any)?.industry,
        avatar: user?.userType === 'job-seeker' 
          ? (user?.profile as any)?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
          : (user?.profile as any)?.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        company: user?.userType === 'job-seeker' ? 'TechCorp' : undefined,
        verified: false
      },
      content: newPostContent,
      image: newPostImage || undefined,
      timestamp: 'now',
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isBookmarked: false,
      type: newPostImage ? 'image' : 'text',
      engagement: {
        views: 0,
        clickThroughRate: 0
      }
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostImage(null);
    setIsExpanded(false);
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            isLiked: !post.isLiked 
          }
        : post
    ));
  };

  const handleBookmark = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const handleComment = (postId: string) => {
    if (!newComment.trim()) return;
    
    // In a real app, this would add the comment to the post
    setNewComment('');
    setSelectedPost(null);
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="w-4 h-4 text-blue-600" />;
      case 'article':
        return <FileText className="w-4 h-4 text-green-600" />;
      case 'achievement':
        return <Award className="w-4 h-4 text-purple-600" />;
      case 'job':
        return <Briefcase className="w-4 h-4 text-orange-600" />;
      default:
        return <MessageCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('•')) {
          return <li key={index} className="ml-4">{line.substring(1).trim()}</li>;
        }
        if (line.includes('#')) {
          const parts = line.split(/(#\w+)/g);
          return (
            <p key={index} className="mb-2">
              {parts.map((part, i) => 
                part.startsWith('#') ? (
                  <span key={i} className="text-primary-600 font-medium hover:underline cursor-pointer">
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
            </p>
          );
        }
        return line.trim() ? <p key={index} className="mb-2">{line}</p> : <br key={index} />;
      });
  };

  return (
    <div>
      <PageHero
        title="Feed"
        subtitle="Share insights and connect"
        kpis={[
          { label: 'Posts', value: posts.length, color: 'blue' },
          { label: 'Engagement', value: `${Math.round(posts.reduce((sum, p) => sum + p.likes + p.comments, 0) / posts.length)}`, color: 'green' },
          { label: 'Mine', value: posts.filter(p => p.author.name.includes(user?.userType === 'job-seeker' ? 'Sarah' : 'TechCorp')).length, color: 'orange' },
          { label: 'Growth', value: '+15', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="trending" className="btn-secondary">Trending</button>,
          <button key="create" className="btn-primary">Create</button>
        ]}
      />

      <div className="page-container section-spacing">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
          {/* Main Feed */}
          <div className="space-y-6">
            {/* Post Composer */}
            <div className="card-elevated p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={user?.userType === 'job-seeker' 
                    ? (user?.profile as any)?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
                    : (user?.profile as any)?.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
                  }
                  alt="Your avatar"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <textarea
                    placeholder="Share an update..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    onFocus={() => setIsExpanded(true)}
                    className="w-full resize-none border-none focus:outline-none text-gray-700 placeholder-gray-500 text-base"
                    rows={isExpanded ? 4 : 1}
                  />
                </div>
              </div>

              {isExpanded && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  {/* Image Preview */}
                  {newPostImage && (
                    <div className="mb-4 relative">
                      <img
                        src={newPostImage}
                        alt="Post preview"
                        className="w-full max-h-64 object-cover rounded-lg"
                      />
                      <button
                        onClick={() => setNewPostImage(null)}
                        className="absolute top-2 right-2 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70 transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => setNewPostImage('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop')}
                        className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
                      >
                        <Image className="w-5 h-5" />
                        <span className="text-sm font-medium">Photo</span>
                      </button>
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
                        <FileText className="w-5 h-5" />
                        <span className="text-sm font-medium">Article</span>
                      </button>
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
                        <Award className="w-5 h-5" />
                        <span className="text-sm font-medium">Celebrate</span>
                      </button>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          setIsExpanded(false);
                          setNewPostContent('');
                          setNewPostImage(null);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleCreatePost}
                        disabled={!newPostContent.trim()}
                        className="px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                      >
                        Post
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post.id} className="card-elevated overflow-hidden">
                  {/* Post Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900 hover:text-primary-600 cursor-pointer">
                              {post.author.name}
                            </h3>
                            {post.author.verified && (
                              <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">
                            {post.author.title}
                            {post.author.company && ` at ${post.author.company}`}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <p className="text-xs text-gray-500">{post.timestamp}</p>
                            <span className="text-xs text-gray-400">•</span>
                            {getPostTypeIcon(post.type)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleBookmark(post.id)}
                          className={`p-2 rounded-full transition-colors ${
                            post.isBookmarked 
                              ? 'text-primary-600 bg-primary-50' 
                              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <Bookmark className={`w-5 h-5 ${post.isBookmarked ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="px-6 pb-4">
                    <div className="prose prose-sm max-w-none">
                      <div className="text-gray-800 leading-relaxed whitespace-pre-line">
                        {formatContent(post.content)}
                      </div>
                    </div>
                  </div>

                  {/* Post Image */}
                  {post.image && (
                    <div className="px-6 pb-4">
                      <img
                        src={post.image}
                        alt="Post content"
                        className="w-full rounded-lg object-cover max-h-96"
                      />
                    </div>
                  )}

                  {/* Engagement Stats */}
                  {post.engagement && (
                    <div className="px-6 pb-4">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {post.engagement.views.toLocaleString()} views
                        </span>
                        <span>CTR: {post.engagement.clickThroughRate}%</span>
                      </div>
                    </div>
                  )}

                  {/* Post Stats */}
                  <div className="px-6 pb-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 border-t border-gray-100 pt-4">
                      <div className="flex items-center space-x-4">
                        <span className="hover:text-primary-600 cursor-pointer transition-colors">
                          {post.likes} likes
                        </span>
                        <span className="hover:text-primary-600 cursor-pointer transition-colors">
                          {post.comments} comments
                        </span>
                        <span className="hover:text-primary-600 cursor-pointer transition-colors">
                          {post.shares} shares
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="px-6 py-3 border-t border-gray-100 bg-gray-50">
                    <div className="flex items-center justify-around">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                          post.isLiked
                            ? 'text-primary-600 bg-primary-50 hover:bg-primary-100'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <ThumbsUp className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                        <span className="font-medium">Like</span>
                      </button>

                      <button
                        onClick={() => setSelectedPost(selectedPost === post.id ? null : post.id)}
                        className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span className="font-medium">Comment</span>
                      </button>

                      <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                        <Share className="w-5 h-5" />
                        <span className="font-medium">Share</span>
                      </button>
                    </div>
                  </div>

                  {/* Comments Section */}
                  {selectedPost === post.id && (
                    <div className="px-6 py-4 border-t border-gray-100 bg-white">
                      {/* Existing Comments */}
                      {comments[post.id] && (
                        <div className="space-y-4 mb-4">
                          {comments[post.id].map((comment) => (
                            <div key={comment.id} className="flex items-start space-x-3">
                              <img
                                src={comment.author.avatar}
                                alt={comment.author.name}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              <div className="flex-1 bg-gray-50 rounded-lg p-3">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="text-sm font-semibold text-gray-900">
                                    {comment.author.name}
                                  </span>
                                  <span className="text-xs text-gray-500">{comment.timestamp}</span>
                                </div>
                                <p className="text-sm text-gray-700">{comment.content}</p>
                                <div className="flex items-center space-x-4 mt-2">
                                  <button
                                    className={`text-xs font-medium transition-colors ${
                                      comment.isLiked ? 'text-primary-600' : 'text-gray-500 hover:text-primary-600'
                                    }`}
                                  >
                                    Like ({comment.likes})
                                  </button>
                                  <button className="text-xs text-gray-500 hover:text-primary-600 font-medium transition-colors">
                                    Reply
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Comment */}
                      <div className="flex items-start space-x-3">
                        <img
                          src={user?.userType === 'job-seeker' 
                            ? (user?.profile as any)?.avatar || 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
                            : (user?.profile as any)?.logo || 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
                          }
                          alt="Your avatar"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="flex-1 flex items-center space-x-2">
                          <input
                            type="text"
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white"
                            onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                          />
                          <button
                            onClick={() => handleComment(post.id)}
                            disabled={!newComment.trim()}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded-full transition-colors disabled:opacity-50"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Trending in Tech</h3>
              <div className="space-y-3">
                {[
                  { topic: 'AI & Machine Learning', posts: '2,340 posts' },
                  { topic: 'Remote Work Culture', posts: '1,890 posts' },
                  { topic: 'Startup Funding', posts: '1,567 posts' },
                  { topic: 'Product Management', posts: '1,234 posts' },
                  { topic: 'Web3 & Blockchain', posts: '987 posts' }
                ].map((trend, index) => (
                  <button
                    key={index}
                    className="block w-full text-left p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{trend.topic}</h4>
                        <p className="text-xs text-gray-500">{trend.posts}</p>
                      </div>
                      <TrendingUp className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* People to Follow */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">People to Follow</h3>
              <div className="space-y-4">
                {[
                  {
                    name: 'Jennifer Liu',
                    title: 'Product Manager at Meta',
                    avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                    mutualConnections: 12
                  },
                  {
                    name: 'Michael Torres',
                    title: 'Senior Developer at Netflix',
                    avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                    mutualConnections: 8
                  },
                  {
                    name: 'Emily Watson',
                    title: 'Design Lead at Figma',
                    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
                    mutualConnections: 15
                  }
                ].map((person, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 hover:text-primary-600 cursor-pointer">
                        {person.name}
                      </h4>
                      <p className="text-sm text-gray-600">{person.title}</p>
                      <p className="text-xs text-gray-500">
                        {person.mutualConnections} mutual connections
                      </p>
                    </div>
                    <button className="px-3 py-1 border border-primary-600 text-primary-600 rounded-full text-sm font-medium hover:bg-primary-50 transition-colors">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Job Posts */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Job Posts</h3>
              <div className="space-y-4">
                {[
                  {
                    title: 'Senior React Developer',
                    company: 'TechCorp',
                    location: 'San Francisco, CA',
                    posted: '2h ago'
                  },
                  {
                    title: 'Product Manager',
                    company: 'StartupXYZ',
                    location: 'Remote',
                    posted: '4h ago'
                  },
                  {
                    title: 'UX Designer',
                    company: 'DesignCo',
                    location: 'New York, NY',
                    posted: '6h ago'
                  }
                ].map((job, index) => (
                  <div key={index} className="p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                    <h4 className="font-medium text-gray-900 hover:text-primary-600">
                      {job.title}
                    </h4>
                    <p className="text-sm text-gray-600">{job.company}</p>
                    <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {job.location}
                      </span>
                      <span>•</span>
                      <span>{job.posted}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional News */}
            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional News</h3>
              <div className="space-y-3">
                {[
                  'Tech layoffs continue to impact industry',
                  'Remote work policies evolving in 2024',
                  'AI skills in highest demand',
                  'Startup funding reaches new milestone',
                  'Cybersecurity roles see 40% growth'
                ].map((headline, index) => (
                  <button
                    key={index}
                    className="block w-full text-left text-sm text-gray-800 hover:text-primary-600 transition-colors p-2 hover:bg-gray-50 rounded"
                  >
                    • {headline}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialFeedPage;
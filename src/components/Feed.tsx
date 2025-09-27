import React, { useState } from 'react';
import PostCreator from './PostCreator';
import Post from './Post';

export interface PostData {
  id: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
}

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<PostData[]>([
    {
      id: '1',
      author: {
        name: 'Alex Chen',
        title: 'Software Engineering Manager at Google',
        avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      },
      content: 'Excited to share that our team just launched a new feature that improves user experience by 40%! The journey from concept to deployment taught us valuable lessons about cross-functional collaboration. #ProductDevelopment #TeamWork',
      timestamp: '2h',
      likes: 156,
      comments: 23,
      shares: 12,
      isLiked: false
    },
    {
      id: '2',
      author: {
        name: 'Maria Rodriguez',
        title: 'UX Research Lead at Spotify',
        avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      },
      content: 'Just finished an incredible user research session. The insights we gained will shape our next quarter\'s roadmap. Sometimes the best solutions come from simply listening to your users. 🎧',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=300&fit=crop',
      timestamp: '4h',
      likes: 89,
      comments: 15,
      shares: 7,
      isLiked: true
    },
    {
      id: '3',
      author: {
        name: 'David Kim',
        title: 'Frontend Developer at Airbnb',
        avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      },
      content: 'React 18 has been a game-changer for our application performance. The concurrent features have reduced our loading times by 60%. Here\'s what we learned during the migration process...',
      timestamp: '1d',
      likes: 234,
      comments: 45,
      shares: 28,
      isLiked: false
    }
  ]);

  const handleCreatePost = (content: string, image?: string) => {
    const newPost: PostData = {
      id: Date.now().toString(),
      author: {
        name: 'Sarah Johnson',
        title: 'Senior Product Designer at TechCorp',
        avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
      },
      content,
      image,
      timestamp: 'now',
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false
    };

    setPosts([newPost, ...posts]);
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

  return (
    <div className="flex-1 max-w-2xl space-y-4">
      <PostCreator onCreatePost={handleCreatePost} />
      
      <div className="space-y-4">
        {posts.map(post => (
          <Post 
            key={post.id} 
            post={post} 
            onLike={() => handleLike(post.id)} 
          />
        ))}
      </div>
    </div>
  );
};

export default Feed;
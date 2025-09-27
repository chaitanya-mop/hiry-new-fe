import React, { useState, useEffect, useMemo, useCallback } from 'react';
import PageHero from '../../common/PageHero';
import { Search, Filter, Plus, Clock, TrendingUp, MessageSquare, Users, Target, ChevronLeft, ChevronRight, X, Send, User, MapPin, Award, Briefcase, Eye, Bot, Bell, BellOff, Zap, ArrowLeft, ArrowRight, Star, Building, Calendar, Globe, Mail, Phone, ChevronUp, ChevronDown, Lightbulb } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { 
  listPosts, 
  getPost, 
  createPost, 
  updatePost, 
  closePost, 
  listComments, 
  addComment, 
  suggestCandidates, 
  getPlaygroundStats, 
  notifyRecruiters, 
  listLiveReqs, 
  promotePost, 
  endLiveReq 
} from '../../../lib/playground';
import { Post, Comment, CandidateLite, PlaygroundStats, LiveReq, Urgency } from '../../../types/playground';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import CustomSelect from '../../common/CustomSelect';

// Utility function to chunk array into groups
const chunk = <T,>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

// PostCard Component
interface PostCardProps {
  post: Post;
  onOpen: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onOpen }) => {
  const { user } = useAuth();
  const isAuthor = post.authorId === user?.id;

  const getUrgencyColor = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'badge-error';
      case 'urgent': return 'badge-warning';
      case 'moderate': return 'badge-info';
      default: return 'badge-neutral';
    }
  };

  const getUrgencyText = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'Very Urgent';
      case 'urgent': return 'Urgent';
      case 'moderate': return 'Moderate';
      default: return 'Sometime';
    }
  };

  return (
    <article 
      className="card card-interactive p-6"
      onClick={() => onOpen(post.id)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h2 className="text-xl font-bold text-gray-900 flex-1 leading-tight">{post.title}</h2>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`badge ${getUrgencyColor(post.urgency)} text-xs`}>
            {getUrgencyText(post.urgency)}
          </span>
          <span className="badge badge-info text-xs">
            <Clock className="w-3 h-3 mr-1" />
            {post.tatHours}h
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
        <span className="flex items-center">
          <MapPin className="w-3 h-3 mr-1" />
          {post.location || 'Remote'}
        </span>
        <span className="flex items-center">
          <Calendar className="w-3 h-3 mr-1" />
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
        <span className="capitalize">{post.status}</span>
      </div>
      
      <p className="text-sm text-gray-700 leading-relaxed line-clamp-3 mb-4">
        {post.description.replace(/[#*]/g, '').substring(0, 120)}...
      </p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {post.skills.slice(0, 3).map((skill, index) => (
          <span key={index} className="skill-tag skill-tag-secondary text-xs">
            {skill}
          </span>
        ))}
        {post.skills.length > 3 && (
          <span className="text-xs text-gray-500">
            +{post.skills.length - 3} more
          </span>
        )}
      </div>
      
      <div className="flex items-center justify-between">
        <button className="text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors">
          Open Thread
        </button>
        <span className="text-xs text-gray-500">0 comments</span>
      </div>
    </article>
  );
};

// Create Post Composer Component
const CreatePostComposer: React.FC = () => {
  const [title, setTitle] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [urgency, setUrgency] = useState<Urgency>('moderate');
  const [tatHours, setTatHours] = useState(24);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [remote, setRemote] = useState(true);

  const urgencyOptions: { value: Urgency; label: string }[] = [
    { value: 'very-urgent', label: 'Very Urgent' },
    { value: 'urgent', label: 'Urgent' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'sometime', label: 'Sometime' }
  ];

  const handleCreatePost = async () => {
    if (!title.trim() || !description.trim()) {
      toast.error('Please fill in title and description');
      return;
    }

    try {
      await createPost({
        title,
        description,
        skills,
        location: location || undefined,
        remote,
        tatHours,
        urgency
      });
      
      // Reset form
      setTitle('');
      setSkills([]);
      setUrgency('moderate');
      setTatHours(24);
      setDescription('');
      setLocation('');
      setRemote(true);
      
      toast.success('Post created successfully!');
    } catch (error) {
      toast.error('Failed to create post');
    }
  };

  const handleNotifyRecruiters = async () => {
    toast.success('Recruiters notified!');
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
          <Plus className="w-4 h-4 text-primary-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">Create Post</h3>
          <p className="text-sm text-gray-600">Share a new requirement</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title</label>
          <input
            type="text"
            placeholder="e.g. Senior React Developer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
          <input
            type="text"
            placeholder="City, State or Remote"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Urgency</label>
            <CustomSelect
              options={urgencyOptions.map(opt => ({ value: opt.value, label: opt.label }))}
              value={urgency}
              onChange={(value) => setUrgency(value as Urgency)}
              placeholder="Select urgency"
              size="sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">TAT (hours)</label>
            <input
              type="number"
              min="1"
              max="168"
              value={tatHours}
              onChange={(e) => setTatHours(parseInt(e.target.value) || 24)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
          <textarea
            placeholder="Describe the role, requirements, and what you're looking for..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCreatePost}
            disabled={!title.trim() || !description.trim()}
            className="btn-primary text-sm disabled:opacity-50 flex items-center"
          >
            <Send className="w-4 h-4 mr-2" />
            Post Requirement
          </button>
          <button
            onClick={handleNotifyRecruiters}
            className="btn-secondary text-sm flex items-center"
          >
            <Bell className="w-4 h-4 mr-2" />
            Notify
          </button>
        </div>
        
        <p className="text-xs text-gray-500">Use clear skills to improve AI matches.</p>
      </div>
    </div>
  );
};

// Thread Summary Component
interface ThreadSummaryProps {
  post: Post;
  onClose: () => void;
  onAddComment: (body: string) => void;
}

const ThreadSummary: React.FC<ThreadSummaryProps> = ({ post, onClose, onAddComment }) => {
  const [replyText, setReplyText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getUrgencyColor = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'badge-error';
      case 'urgent': return 'badge-warning';
      case 'moderate': return 'badge-info';
      default: return 'badge-neutral';
    }
  };

  const getUrgencyText = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'Very Urgent';
      case 'urgent': return 'Urgent';
      case 'moderate': return 'Moderate';
      default: return 'Sometime';
    }
  };

  const handleSubmit = async () => {
    if (!replyText.trim()) return;
    
    setIsSubmitting(true);
    try {
      await onAddComment(replyText);
      setReplyText('');
      toast.success('Reply posted successfully');
    } catch (error) {
      toast.error('Failed to post reply');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Quick Reply</h3>
            <p className="text-sm text-gray-600">Respond to this post</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="btn-ghost p-2"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {/* Post Summary */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 line-clamp-1 mb-2">{post.title}</h4>
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`badge ${getUrgencyColor(post.urgency)} text-xs`}>
            {getUrgencyText(post.urgency)}
          </span>
          <span className="badge badge-info text-xs">
            <Clock className="w-3 h-3 mr-1" />
            {post.tatHours}h TAT
          </span>
          <span className={`badge ${post.status === 'closed' ? 'badge-neutral' : 'badge-success'} text-xs`}>
            {post.status === 'closed' ? 'Closed' : 'Open'}
          </span>
        </div>
      </div>

      {/* Reply Composer */}
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Your Reply</label>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your reply..."
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />
        </div>
        
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">Ctrl+Enter to send</p>
          <button
            onClick={handleSubmit}
            disabled={!replyText.trim() || isSubmitting}
            className="btn-primary text-sm flex items-center disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Posting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Reply
              </>
            )}
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">Recent Activity</h4>
            <p className="text-sm text-gray-600">Latest updates</p>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { user: 'Alex Chen', action: 'replied to this post', time: '2 min ago' },
            { user: 'Maria Rodriguez', action: 'suggested a candidate', time: '5 min ago' },
            { user: 'David Kim', action: 'followed this post', time: '10 min ago' }
          ].map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-2 bg-gray-50 rounded-lg">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-3 h-3 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// FocusedPost Component for single-post view
interface FocusedPostProps {
  postId: string;
  onClose: () => void;
}

const FocusedPost: React.FC<FocusedPostProps> = ({ postId, onClose }) => {
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPostData();
  }, [postId]);

  const loadPostData = async () => {
    try {
      const [postData, commentsData] = await Promise.all([
        getPost(postId),
        listComments(postId)
      ]);
      
      if (postData) {
        setPost(postData);
        setComments(commentsData);
      }
    } catch (error) {
      console.error('Failed to load post data:', error);
      toast.error('Failed to load post');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClosePost = async () => {
    if (!post) return;
    
    try {
      await closePost(post.id);
      setPost(prev => prev ? { ...prev, status: 'closed' } : null);
      toast.success('Post closed successfully');
    } catch (error) {
      toast.error('Failed to close post');
    }
  };

  const getUrgencyColor = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'badge-error';
      case 'urgent': return 'badge-warning';
      case 'moderate': return 'badge-info';
      default: return 'badge-neutral';
    }
  };

  const getUrgencyText = (urgency: Urgency) => {
    switch (urgency) {
      case 'very-urgent': return 'Very Urgent';
      case 'urgent': return 'Urgent';
      case 'moderate': return 'Moderate';
      default: return 'Sometime';
    }
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-gray-200 rounded w-1/4"></div>
        <div className="h-64 bg-gray-200 rounded-xl"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Post Not Found</h2>
        <button onClick={onClose} className="btn-primary">
          ← Back to All Posts
        </button>
      </div>
    );
  }

  const isAuthor = post.authorId === user?.id;

  return (
    <div className="space-y-6">
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-primary-600" />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Post Details</h1>
          <p className="text-sm text-gray-600">View and manage this requirement</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`badge ${getUrgencyColor(post.urgency)} text-sm`}>
            {getUrgencyText(post.urgency)}
          </span>
          <span className="badge badge-info text-sm">
            <Clock className="w-4 h-4 mr-1" />
            {post.tatHours}h TAT
          </span>
        </div>
      </div>

      {/* Post Content Card */}
      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">{post.title}</h2>
        
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            {post.location || 'Remote'}
          </span>
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {new Date(post.createdAt).toLocaleDateString()}
          </span>
          <span className="flex items-center">
            <MessageSquare className="w-4 h-4 mr-1" />
            {comments.length} comments
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.skills.map((skill, index) => (
            <span key={index} className="skill-tag skill-tag-secondary text-sm">
              {skill}
            </span>
          ))}
        </div>

        {/* Post Body */}
        <div className="prose prose-sm max-w-none mb-6">
          <div dangerouslySetInnerHTML={{ 
            __html: post.description
              .replace(/\n/g, '<br>')
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/## (.*)/g, '<h3 class="text-lg font-semibold text-gray-800 mb-2">$1</h3>')
          }} />
        </div>

        {/* Post Actions */}
        {isAuthor && post.status === 'open' && (
          <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleClosePost}
              className="btn-secondary flex items-center"
            >
              <X className="w-4 h-4 mr-2" />
              Close Post
            </button>
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="card">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Comments ({comments.length})</h3>
              <p className="text-sm text-gray-600">Discussion thread</p>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          {comments.length > 0 ? (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-semibold text-gray-900">Recruiter</span>
                        <span className="text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageSquare className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-sm text-gray-600">No comments yet. Use the quick reply panel to start the conversation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Collapsed Candidate Strip Component
interface CandidateStripProps {
  suggestions: CandidateLite[];
  isExpanded: boolean;
  onToggle: () => void;
}

const CandidateStrip: React.FC<CandidateStripProps> = ({ suggestions, isExpanded, onToggle }) => {
  const handleSubmitCandidate = (candidate: CandidateLite) => {
    Swal.fire({
      title: '📤 Submit Candidate?',
      html: `
        <div class="text-left">
          <p>Submit <span class="font-semibold text-gray-900">${candidate.name}</span> for this position?</p>
          <div class="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div class="text-sm text-blue-800">
              <div><span class="font-semibold">Experience:</span> ${candidate.experienceYears} years</div>
              <div><span class="font-semibold">Skills:</span> ${candidate.primarySkills.join(', ')}</div>
              <div><span class="font-semibold">Availability:</span> ${candidate.availability}</div>
            </div>
          </div>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Submit Candidate',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ed0055'
    }).then((result) => {
      if (result.isConfirmed) {
        toast.success(`${candidate.name} submitted successfully`);
      }
    });
  };

  if (suggestions.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white border-t border-gray-200 shadow-xl">
      {!isExpanded ? (
        /* Collapsed Strip */
        <div className="h-14 flex items-center justify-center px-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary-600" />
              <span className="text-sm font-semibold text-gray-900">
                Found {suggestions.length} candidate matches
              </span>
            </div>
            <button
              onClick={onToggle}
              className="btn-primary flex items-center"
            >
              Show Candidates
              <ChevronUp className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      ) : (
        /* Expanded Overlay */
        <div className="max-h-[50vh] overflow-hidden">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">AI Candidate Suggestions</h3>
                  <p className="text-sm text-gray-600">{suggestions.length} matches found</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="btn-secondary text-sm">
                  Submit All
                </button>
                <button
                  onClick={onToggle}
                  className="btn-secondary flex items-center"
                >
                  Collapse
                  <ChevronDown className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Candidate Cards */}
          <div className="p-4 overflow-auto">
            <div className="flex gap-3 overflow-x-auto pb-2">
              {suggestions.map((candidate) => (
                <div
                  key={candidate.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm min-w-[260px] hover:shadow-lg hover:border-gray-300 transition-all duration-200"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">{candidate.name}</h4>
                      <p className="text-xs text-gray-500">
                        {candidate.experienceYears} years experience
                      </p>
                      {candidate.location && (
                        <p className="text-xs text-gray-500 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {candidate.location}
                        </p>
                      )}
                    </div>
                    {candidate.score && (
                      <div className="text-right">
                        <div className="text-lg font-semibold text-primary-600">{candidate.score}%</div>
                        <div className="text-xs text-gray-500">match</div>
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <div className="flex flex-wrap gap-1">
                      {candidate.primarySkills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="skill-tag skill-tag-secondary text-xs">
                          {skill}
                        </span>
                      ))}
                      {candidate.primarySkills.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{candidate.primarySkills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge text-xs ${
                      candidate.availability === 'Immediate' ? 'badge-success' :
                      candidate.availability === '2 weeks' ? 'badge-warning' : 'badge-info'
                    }`}>
                      {candidate.availability}
                    </span>
                    {candidate.onBench && (
                      <span className="badge badge-info text-xs">On Bench</span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSubmitCandidate(candidate)}
                      className="flex-1 btn-primary text-xs py-2"
                    >
                      Submit
                    </button>
                    <button className="btn-secondary text-xs py-2 px-3">
                      <Eye className="w-3 h-3" />
                    </button>
                    <button className="btn-secondary text-xs py-2 px-3">
                      <MessageSquare className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main PlaygroundPage Component
const PlaygroundPage: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [suggestions, setSuggestions] = useState<CandidateLite[]>([]);
  const [stats, setStats] = useState<PlaygroundStats | null>(null);
  const [liveReqs, setLiveReqs] = useState<LiveReq[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState<Urgency | 'all'>('all');
  const [showMyPosts, setShowMyPosts] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [pageIndex, setPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCandidateRailExpanded, setIsCandidateRailExpanded] = useState(false);
  const [savedScrollY, setSavedScrollY] = useState<number>(0);

  // URL state management
  const [searchParams, setSearchParams] = useState(new URLSearchParams(window.location.search));
  const postId = searchParams.get('postId') || '';
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);

  // URL and localStorage management
  useEffect(() => {
    const handlePopState = () => {
      setSearchParams(new URLSearchParams(window.location.search));
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (postId) {
      localStorage.setItem('pg.lastPostId', postId);
      loadPostDetails();
      loadSuggestions();
    } else {
      setSelectedPost(null);
      setComments([]);
      setSuggestions([]);
    }
  }, [postId]);

  // Live Reqs rotation logic
  const liveReqSets = useMemo(() => chunk(liveReqs, 3), [liveReqs]);

  useEffect(() => {
    if (liveReqSets.length <= 1 || isPaused) return;
    
    const interval = setInterval(() => {
      setPageIndex(prev => (prev + 1) % liveReqSets.length);
    }, 10000);
    
    return () => clearInterval(interval);
  }, [liveReqSets.length, isPaused]);

  // Data loading
  useEffect(() => {
    loadInitialData();
    
    // Set up polling
    const statsInterval = setInterval(loadStats, 60000);
    const liveReqsInterval = setInterval(loadLiveReqs, 30000);
    
    return () => {
      clearInterval(statsInterval);
      clearInterval(liveReqsInterval);
    };
  }, []);

  const loadInitialData = async () => {
    try {
      await Promise.all([
        loadPosts(),
        loadStats(),
        loadLiveReqs()
      ]);
    } catch (error) {
      console.error('Failed to load initial data:', error);
      toast.error('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const loadPosts = async () => {
    try {
      const data = await listPosts({ 
        q: searchTerm, 
        urgency: urgencyFilter === 'all' ? undefined : urgencyFilter 
      });
      setPosts(data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  };

  const loadStats = async () => {
    try {
      const data = await getPlaygroundStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  const loadLiveReqs = async () => {
    try {
      const data = await listLiveReqs();
      setLiveReqs(data);
    } catch (error) {
      console.error('Failed to load live reqs:', error);
    }
  };

  const loadPostDetails = async () => {
    if (!postId) return;
    
    try {
      const [postData, commentsData] = await Promise.all([
        getPost(postId),
        listComments(postId)
      ]);
      
      if (postData) {
        setSelectedPost(postData);
        setComments(commentsData);
      } else {
        // Post not found, clear selection
        handleClosePost();
      }
    } catch (error) {
      console.error('Failed to load post details:', error);
      toast.error('Failed to load post details');
    }
  };

  const loadSuggestions = async () => {
    if (!postId) return;
    
    try {
      const data = await suggestCandidates({ postId });
      setSuggestions(data);
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    }
  };

  const handleOpenPost = (postIdToOpen: string) => {
    setSavedScrollY(window.scrollY);
    const params = new URLSearchParams(window.location.search);
    params.set('postId', postIdToOpen);
    window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
    setSearchParams(params);
  };

  const handleClosePost = () => {
    const params = new URLSearchParams(window.location.search);
    params.delete('postId');
    const newUrl = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
    setSearchParams(params);
    setIsCandidateRailExpanded(false);
    
    // Restore scroll position
    setTimeout(() => {
      window.scrollTo({ top: savedScrollY, behavior: 'smooth' });
    }, 100);
  };

  const handleAddComment = async (body: string) => {
    if (!postId) return;
    
    try {
      const newComment = await addComment(postId, { body });
      setComments(prev => [...prev, newComment]);
      
      // Update comment count in posts list
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { ...post, updatedAt: new Date().toISOString() }
          : post
      ));
    } catch (error) {
      throw error;
    }
  };

  const handlePrevSet = () => {
    setPageIndex(prev => (prev - 1 + liveReqSets.length) % liveReqSets.length);
  };

  const handleNextSet = () => {
    setPageIndex(prev => (prev + 1) % liveReqSets.length);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }
    
    switch (e.key) {
      case 'Escape':
        if (postId) {
          e.preventDefault();
          handleClosePost();
        }
        break;
      case '/':
        e.preventDefault();
        document.getElementById('search-input')?.focus();
        break;
      case 'r':
      case 'R':
        if (selectedPost) {
          e.preventDefault();
          document.getElementById('quick-reply')?.focus();
        }
        break;
      case 'ArrowLeft':
        if (liveReqSets.length > 1) {
          e.preventDefault();
          handlePrevSet();
        }
        break;
      case 'ArrowRight':
        if (liveReqSets.length > 1) {
          e.preventDefault();
          handleNextSet();
        }
        break;
    }
  }, [selectedPost, liveReqSets.length, postId]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch = !searchTerm || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesUrgency = urgencyFilter === 'all' || post.urgency === urgencyFilter;
    const matchesAuthor = !showMyPosts || post.authorId === user?.id;
    
    return matchesSearch && matchesUrgency && matchesAuthor;
  });

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-32 bg-gray-200 rounded-lg"></div>
        <div className="h-64 bg-gray-200 rounded-lg"></div>
      </div>
    );
  }

  const currentLiveReqSet = liveReqSets[pageIndex] || [];

  // Focus mode - show only selected post
  if (postId) {
    return (
      <div>
        <PageHero
          title="Playground"
          subtitle="Live recruiting collaboration"
          kpis={stats ? [
            { label: 'Opened Today', value: stats.openedToday, color: 'blue' },
            { label: 'Avg TAT', value: `${stats.avgTatHours}h`, color: 'green' },
            { label: 'Closing Soon', value: stats.closingSoon, color: 'orange' },
            { label: 'Your Posts', value: posts.filter(p => p.authorId === user?.id && p.status === 'open').length, color: 'purple' }
          ] : []}
        />

        <div className="page-container section-spacing">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
            {/* Focused Post */}
            <div className="card-elevated">
              <FocusedPost postId={postId} onClose={handleClosePost} />
            </div>

            {/* Right Panel - Thread Summary */}
            <aside className="card sticky top-24 h-[calc(100vh-120px)] overflow-auto">
              {selectedPost && selectedPost.status !== 'closed' ? (
                <ThreadSummary
                  post={selectedPost}
                  onClose={handleClosePost}
                  onAddComment={handleAddComment}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Post Closed</h3>
                    <p className="text-sm text-gray-600">
                      This post is no longer accepting replies
                    </p>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>

        {/* Bottom Candidate Rail */}
        {selectedPost && selectedPost.status !== 'closed' && (
          <CandidateStrip
            suggestions={suggestions}
            isExpanded={isCandidateRailExpanded}
            onToggle={() => setIsCandidateRailExpanded(!isCandidateRailExpanded)}
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHero
        title="Playground"
        subtitle="Live recruiting collaboration"
        kpis={stats ? [
          { label: 'Today', value: stats.openedToday, color: 'blue' },
          { label: 'TAT', value: `${stats.avgTatHours}h`, color: 'green' },
          { label: 'Closing', value: stats.closingSoon, color: 'orange' },
          { label: 'My Posts', value: posts.filter(p => p.authorId === user?.id && p.status === 'open').length, color: 'purple', hideBelow: 'sm' }
        ] : []}
        actions={[
          <button key="create" className="btn-primary">Create</button>
        ]}
      />

      <div className="page-container section-spacing">
        {/* Live Requirements Alert */}
        {liveReqs.length > 0 && (
          <div className="card bg-red-50 border-red-200 p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-900">Live Requirements</h3>
                  <p className="text-sm text-red-700">{liveReqs.length} urgent requirements need attention</p>
                </div>
              </div>
                
              {liveReqSets.length > 1 && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrevSet}
                    className="btn-ghost p-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  
                  <div className="flex space-x-1">
                    {liveReqSets.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setPageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === pageIndex ? 'bg-red-600' : 'bg-red-300'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={handleNextSet}
                    className="btn-ghost p-2"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentLiveReqSet.map((liveReq) => {
                const post = posts.find(p => p.id === liveReq.postId);
                if (!post) return null;
                
                const timeLeft = new Date(liveReq.expiresAt).getTime() - Date.now();
                const hoursLeft = Math.max(0, Math.floor(timeLeft / (1000 * 60 * 60)));
                const minutesLeft = Math.max(0, Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60)));
                const isUrgent = timeLeft < 60 * 60 * 1000;
                
                return (
                  <div key={liveReq.postId} className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-900 truncate flex-1 mr-2">
                        {post.title}
                      </h4>
                      <span className="badge badge-error text-xs whitespace-nowrap">
                        Very Urgent
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded font-semibold ${
                        isUrgent ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {hoursLeft}h {minutesLeft}m left
                      </span>
                      
                      <button
                        onClick={() => handleOpenPost(post.id)}
                        className="btn-primary text-xs py-1 px-3"
                      >
                        View
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
          {/* LEFT: Feed */}
          <div className="space-y-6">
            {/* Search & Filters Section */}
            <div className="card">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Search className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Search & Filter</h3>
                    <p className="text-sm text-gray-600">Find specific requirements</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="search-container flex-1">
                    <Search className="search-icon" />
                    <input
                      id="search-input"
                      type="text"
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                  </div>
            
                  <CustomSelect
                    options={[
                      { value: 'all', label: 'All Urgency' },
                      { value: 'very-urgent', label: 'Very Urgent' },
                      { value: 'urgent', label: 'Urgent' },
                      { value: 'moderate', label: 'Moderate' },
                      { value: 'sometime', label: 'Sometime' }
                    ]}
                    value={urgencyFilter}
                    onChange={(value) => setUrgencyFilter(value as Urgency | 'all')}
                    placeholder="All Urgency"
                    size="sm"
                    className="w-40"
                  />
            
                  <label className="flex items-center space-x-2 cursor-pointer whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={showMyPosts}
                      onChange={(e) => setShowMyPosts(e.target.checked)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="text-sm font-medium text-gray-700">My Posts</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Posts Feed Section */}
            <div className="card">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Recent Posts</h3>
                      <p className="text-sm text-gray-600">{filteredPosts.length} requirements found</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    Updated {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                {filteredPosts.length > 0 ? (
                  <div className="space-y-4">
                    {filteredPosts.map((post) => (
                      <PostCard key={post.id} post={post} onOpen={handleOpenPost} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">No posts found</h3>
                    <p className="text-sm text-gray-600 mb-6">
                      Try adjusting your search criteria or create a new post.
                    </p>
                    <button className="btn-primary">
                      Create Your First Post
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Create Post Panel */}
          <aside className="card sticky top-24 h-[calc(100vh-120px)] overflow-auto">
            <div className="p-4">
              <CreatePostComposer />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PlaygroundPage;
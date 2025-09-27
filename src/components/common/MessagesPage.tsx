import React, { useState } from 'react';
import PageHero from './PageHero';
import { Search, Plus, Phone, Video, MoreHorizontal, Send, Smile, Paperclip, Archive, Star, Trash2, Info, Settings } from 'lucide-react';

const MessagesPage: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const conversations = [
    {
      id: '1',
      name: 'Alex Chen',
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      lastMessage: 'Thanks for the design feedback! I\'ll implement those changes and get back to you by tomorrow.',
      timestamp: '2h',
      unread: true,
      online: true,
      company: 'Google',
      title: 'Software Engineering Manager'
    },
    {
      id: '2',
      name: 'Maria Rodriguez',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      lastMessage: 'The user research findings are ready for review. I\'ve compiled all the insights into a comprehensive report.',
      timestamp: '4h',
      unread: false,
      online: false,
      company: 'Spotify',
      title: 'UX Research Lead'
    },
    {
      id: '3',
      name: 'David Kim',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      lastMessage: 'Let\'s schedule a meeting to discuss the React migration strategy. I have some concerns about the timeline.',
      timestamp: '1d',
      unread: false,
      online: true,
      company: 'Airbnb',
      title: 'Frontend Developer'
    }
  ];

  const messages = [
    {
      id: '1',
      sender: 'Alex Chen',
      content: 'Hey Sarah! I had a chance to look at the new design mockups you shared yesterday.',
      timestamp: '10:30 AM',
      isOwn: false,
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: '2',
      sender: 'Sarah Johnson',
      content: 'Great! What did you think? I tried to address the accessibility concerns we discussed in our last meeting.',
      timestamp: '10:32 AM',
      isOwn: true,
      avatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: '3',
      sender: 'Alex Chen',
      content: 'The color contrast improvements look perfect. The new navigation structure is much more intuitive too.',
      timestamp: '10:35 AM',
      isOwn: false,
      avatar: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      setNewMessage('');
    }
  };

  const selectedConversationData = conversations.find(conv => conv.id === selectedConversation);

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <PageHero
        title="Messages"
        subtitle="Stay connected with network"
        kpis={[
          { label: 'Conversations', value: conversations.length, color: 'blue' },
          { label: 'Unread', value: conversations.filter(c => c.unread).length, color: 'orange' },
          { label: 'Online', value: conversations.filter(c => c.online).length, color: 'green' },
          { label: 'Response', value: '92%', color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="archive" className="btn-secondary">Archive</button>,
          <button key="compose" className="btn-primary">Compose</button>
        ]}
      />

      <div className="page-container section-spacing">
        <div className="card-elevated h-[calc(100vh-16rem)] flex">
          {/* Conversations Sidebar */}
          <div className="w-96 border-r border-gray-200 flex flex-col bg-gray-50">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 bg-white">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="heading-sm">Messages</h2>
                  <p className="text-sm text-gray-600 mt-1">{conversations.length} conversations</p>
                </div>
                <div className="flex space-x-2">
                  <button className="btn-ghost">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button className="btn-ghost">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Search */}
              <div className="search-container">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 shadow-sm focus:bg-white"
                />
              </div>

              {/* Quick Actions */}
              <div className="filter-tabs mt-4">
                <button className="filter-tab filter-tab-active">All</button>
                <button className="filter-tab filter-tab-inactive">Unread</button>
                <button className="filter-tab filter-tab-inactive">Archived</button>
              </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`w-full p-4 border-b border-gray-100 hover:bg-white transition-colors text-left ${
                    selectedConversation === conversation.id ? 'bg-white border-r-4 border-r-primary-600 shadow-sm' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <img
                        src={conversation.avatar}
                        alt={conversation.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      {conversation.online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-semibold text-sm truncate ${
                          conversation.unread ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {conversation.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 flex-shrink-0">
                            {conversation.timestamp}
                          </span>
                          {conversation.unread && (
                            <div className="w-3 h-3 bg-primary-600 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{conversation.title} at {conversation.company}</p>
                      <p className={`text-sm truncate ${
                        conversation.unread ? 'text-gray-900 font-medium' : 'text-gray-600'
                      }`}>
                        {conversation.lastMessage}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{conversations.filter(c => c.unread).length} unread</span>
                <span>{conversations.filter(c => c.online).length} online</span>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-white">
            {selectedConversationData ? (
              <>
                {/* Chat Header */}
                <div className="p-6 border-b border-gray-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={selectedConversationData.avatar}
                          alt={selectedConversationData.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        {selectedConversationData.online && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div>
                        <h2 className="font-bold text-gray-900 text-lg">
                          {selectedConversationData.name}
                        </h2>
                        <p className="text-sm text-gray-600">{selectedConversationData.title}</p>
                        <p className="text-xs text-gray-500">{selectedConversationData.company}</p>
                        <p className="text-xs text-emerald-600 font-medium mt-1">
                          {selectedConversationData.online ? 'Online now' : 'Last seen 2h ago'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="btn-ghost">
                        <Phone className="w-5 h-5" />
                      </button>
                      <button className="btn-ghost">
                        <Video className="w-5 h-5" />
                      </button>
                      <button className="btn-ghost">
                        <Info className="w-5 h-5" />
                      </button>
                      <button className="btn-ghost">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-end space-x-3 max-w-2xl ${message.isOwn ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <img
                          src={message.avatar}
                          alt={message.sender}
                          className="w-8 h-8 rounded-xl object-cover flex-shrink-0"
                        />
                        <div className={`px-6 py-4 rounded-2xl shadow-sm ${
                          message.isOwn
                            ? 'bg-primary-600 text-white rounded-br-md'
                            : 'bg-white text-gray-900 border border-gray-200 rounded-bl-md'
                        }`}>
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <p className={`text-xs mt-2 ${
                            message.isOwn ? 'text-primary-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-gray-200 bg-white">
                  <div className="flex items-end space-x-4">
                    <button className="btn-ghost">
                      <Paperclip className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-1 relative">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSendMessage();
                          }
                        }}
                        placeholder="Type a message..."
                        rows={1}
                        className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none max-h-32 bg-gray-50 focus:bg-white transition-colors"
                        style={{ minHeight: '48px' }}
                      />
                      <button className="absolute right-3 top-1/2 transform -translate-y-1/2 btn-ghost">
                        <Smile className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Message Actions */}
                  <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>Press Enter to send, Shift+Enter for new line</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span>{selectedConversationData.online ? 'Online' : 'Offline'}</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <MoreHorizontal className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="empty-state-title">Select a conversation</h3>
                  <p className="empty-state-description">
                    Choose a conversation from the sidebar to start messaging with your professional network
                  </p>
                  <button className="btn-primary">
                    Start New Conversation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
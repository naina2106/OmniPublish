import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './store/postsSlice';
import PlatformManager from './components/PlatformManager';
import StateVisualizer from './components/StateVisualizer';
import PostForm from './components/PostForm';
import PostCard from './components/PostCard';
import { 
  Send, 
  Search, 
  Filter, 
  Plus, 
  Terminal, 
  Cpu 
} from 'lucide-react';
import { Github } from './components/Icons';

export default function App() {
  const dispatch = useDispatch();
  
  // Select state from slices
  const posts = useSelector((state) => state.posts);
  const platforms = useSelector((state) => state.platforms);

  // Component UI state
  const [editingPost, setEditingPost] = useState(null);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [platformFilter, setPlatformFilter] = useState('all');

  // Load initial posts mock API call on mount
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Derived filter calculations
  const filteredPosts = posts.ids
    .map(id => posts.entities[id])
    .filter(post => {
      if (!post) return false;
      
      const matchesSearch = 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
      
      const matchesPlatform = platformFilter === 'all' || 
        (post.platformIds && post.platformIds.includes(platformFilter));

      return matchesSearch && matchesStatus && matchesPlatform;
    });

  const handleEditClick = (post) => {
    setEditingPost(post);
    setIsComposerOpen(true);
  };

  const handleCreateClick = () => {
    setEditingPost(null);
    setIsComposerOpen(true);
  };

  return (
    <div className="app-container">
      {/* Premium Header */}
      <header className="glass-panel app-header">
        <div className="header-branding">
          <div className="header-logo-box text-white">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h1 className="gradient-title" style={{ fontSize: '1.5rem', fontWeight: 700 }}>OmniPublish</h1>
            <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Centralized Cross-Platform Publisher powered by Redux Toolkit</p>
          </div>
        </div>

        <div className="header-actions">
          <div className="search-wrapper">
            <Search className="search-icon w-4 h-4" />
            <input
              type="text"
              placeholder="Search scheduled posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-glass search-input"
            />
          </div>

          <button onClick={handleCreateClick} className="btn-primary">
            <Plus className="w-4 h-4" />
            Compose
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="workspace-grid">
        {/* Left Side: Channel Manager & Filters */}
        <section className="sidebar-layout">
          {/* Active Filtering Pane */}
          <div className="glass-panel">
            <div className="flex-items-center gap-2" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <Filter className="w-4 h-4 text-indigo-400" />
              <h2 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#e2e8f0' }}>Refine Posts List</h2>
            </div>
            
            <div className="form-row-2">
              <div className="form-group">
                <label>Status Type</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input-glass"
                  style={{ padding: '0.5rem', fontSize: '0.75rem' }}
                >
                  <option value="all">All Statuses</option>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>
              </div>

              <div className="form-group">
                <label>Target Channel</label>
                <select
                  value={platformFilter}
                  onChange={(e) => setPlatformFilter(e.target.value)}
                  className="input-glass"
                  style={{ padding: '0.5rem', fontSize: '0.75rem' }}
                >
                  <option value="all">All Channels</option>
                  {platforms.ids.map(id => (
                    <option key={id} value={id}>
                      {platforms.entities[id]?.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <PlatformManager />
        </section>

        {/* Right Side: Posts Feed and Redux state viewer */}
        <section className="content-layout">
          {/* Post Queue Column */}
          <div className="feed-container">
            <div className="feed-header">
              <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f1f5f9' }} className="flex-items-center gap-2">
                📬 Content Pipeline 
              </h2>
              <span className="feed-badge">
                {filteredPosts.length} queued
              </span>
            </div>

            {posts.status === 'loading' && posts.ids.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '2rem', height: '2rem', border: '3px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Fetching normalized schema from mock API...</p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: '#64748b', fontSize: '0.875rem', borderStyle: 'dashed' }}>
                <p>No content matches your filters.</p>
                <button 
                  onClick={handleCreateClick}
                  className="btn-link"
                  style={{ fontSize: '0.75rem', color: '#818cf8', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', marginTop: '0.5rem' }}
                >
                  Create a new post
                </button>
              </div>
            ) : (
              <div className="feed-list">
                {filteredPosts.map(post => (
                  <PostCard key={post.id} post={post} onEdit={handleEditClick} />
                ))}
              </div>
            )}
          </div>

          {/* Interactive State visualizer */}
          <div className="visualizer-section">
            <StateVisualizer />
          </div>
        </section>
      </main>

      {/* Composer modal overlay */}
      {isComposerOpen && (
        <div className="composer-overlay">
          <div className="composer-modal">
            <PostForm 
              editingPost={editingPost} 
              onClose={() => {
                setIsComposerOpen(false);
                setEditingPost(null);
              }} 
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer-layout">
        <span>© 2026 OmniPublish Engine. All rights reserved.</span>
        <span className="flex-items-center gap-2">
          <Terminal className="w-4 h-4" /> Built for Redux state normalization laboratory
        </span>
      </footer>
    </div>
  );
}

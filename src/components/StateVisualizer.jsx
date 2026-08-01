import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Database, Code, RefreshCw, GitBranch } from 'lucide-react';

export default function StateVisualizer() {
  const state = useSelector((s) => s);
  const [activeTab, setActiveTab] = useState('full');

  const getStatusColorStyle = (status) => {
    if (status === 'loading') return { color: '#fbbf24', backgroundColor: 'rgba(251, 191, 36, 0.1)' };
    if (status === 'succeeded') return { color: '#34d399', backgroundColor: 'rgba(52, 211, 153, 0.1)' };
    return { color: '#94a3b8', backgroundColor: 'rgba(148, 163, 184, 0.1)' };
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'col', height: '100%', minHeight: '500px', flexDirection: 'column' }}>
      <div className="visualizer-header">
        <div className="visualizer-title-group">
          <Database className="w-5 h-5 text-indigo-400" />
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#e2e8f0' }}>Redux Store</h2>
        </div>
        <div className="visualizer-tabs">
          <button
            onClick={() => setActiveTab('full')}
            className={`tab-btn ${activeTab === 'full' ? 'active' : ''}`}
          >
            Full JSON
          </button>
          <button
            onClick={() => setActiveTab('posts')}
            className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          >
            Posts
          </button>
          <button
            onClick={() => setActiveTab('platforms')}
            className={`tab-btn ${activeTab === 'platforms' ? 'active' : ''}`}
          >
            Platforms
          </button>
        </div>
      </div>

      <div className="visualizer-status-bar">
        <span className="flex-items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5" style={{ animation: state.posts.status === 'loading' ? 'spin 2s linear infinite' : 'none' }} />
          Status: <span className="status-badge" style={getStatusColorStyle(state.posts.status)}>{state.posts.status}</span>
        </span>
        <span className="flex-items-center gap-2">
          <GitBranch className="w-3.5 h-3.5 text-purple-400" />
          Normalized: <strong style={{ color: '#fff' }}>True</strong>
        </span>
      </div>

      <div className="visualizer-code-box">
        {activeTab === 'full' && (
          <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(state, null, 2)}</pre>
        )}
        {activeTab === 'posts' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span style={{ color: '#a855f7' }}>// posts.ids (Primary Keys Array)</span>
              <pre style={{ marginTop: '0.25rem', color: '#cbd5e1' }}>{JSON.stringify(state.posts.ids, null, 2)}</pre>
            </div>
            <div>
              <span style={{ color: '#a855f7' }}>// posts.entities (Lookup Map)</span>
              <pre style={{ marginTop: '0.25rem', color: '#cbd5e1' }}>{JSON.stringify(state.posts.entities, null, 2)}</pre>
            </div>
          </div>
        )}
        {activeTab === 'platforms' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span style={{ color: '#34d399' }}>// platforms.ids (Primary Keys Array)</span>
              <pre style={{ marginTop: '0.25rem', color: '#cbd5e1' }}>{JSON.stringify(state.platforms.ids, null, 2)}</pre>
            </div>
            <div>
              <span style={{ color: '#34d399' }}>// platforms.entities (Lookup Map)</span>
              <pre style={{ marginTop: '0.25rem', color: '#cbd5e1' }}>{JSON.stringify(state.platforms.entities, null, 2)}</pre>
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '1rem', fontSize: '10px', color: '#64748b', textAlign: 'center' }} className="flex-items-center gap-2 justify-center">
        <Code className="w-3 h-3" />
        Redux Toolkit State Updates are Reactively Rendered Above
      </div>
    </div>
  );
}

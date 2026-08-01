import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deletePostAsync } from '../store/postsSlice';
import { Trash2, Edit3, Clock } from 'lucide-react';

export default function PostCard({ post, onEdit }) {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'published':
        return { color: '#34d399', backgroundColor: 'rgba(52, 211, 153, 0.1)', borderColor: 'rgba(52, 211, 153, 0.25)' };
      case 'scheduled':
        return { color: '#818cf8', backgroundColor: 'rgba(129, 140, 248, 0.1)', borderColor: 'rgba(129, 140, 248, 0.25)' };
      default:
        return { color: '#94a3b8', backgroundColor: 'rgba(148, 163, 184, 0.1)', borderColor: 'rgba(148, 163, 184, 0.25)' };
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="glass-panel post-card">
      {/* Stripe on top showing primary platform color */}
      {post.platformIds && post.platformIds.length > 0 && (
        <div 
          className="post-card-stripe"
          style={{ 
            backgroundColor: platforms.entities[post.platformIds[0]]?.color || '#6366f1' 
          }}
        />
      )}

      <div className="post-card-header">
        <div className="post-card-meta">
          <span className="post-status-badge" style={getStatusStyle(post.status)}>
            {post.status}
          </span>
          <h3 className="post-card-title">
            {post.title}
          </h3>
        </div>
        <div className="platform-actions">
          <button
            onClick={() => onEdit(post)}
            className="action-btn"
            title="Edit Post"
            style={{ padding: '0.4rem' }}
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => dispatch(deletePostAsync(post.id))}
            className="action-btn danger"
            title="Delete Post"
            style={{ padding: '0.4rem' }}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="post-card-body">
        {post.content}
      </p>

      {/* Target platform badges rendered from platform lookup */}
      <div className="post-card-footer">
        <div className="post-platform-tags">
          {post.platformIds && post.platformIds.map(platformId => {
            const platform = platforms.entities[platformId];
            if (!platform) return null;
            return (
              <span
                key={platformId}
                className="platform-tag"
                style={{
                  backgroundColor: `${platform.color}10`,
                  borderColor: `${platform.color}30`,
                  color: platform.color,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: platform.color, borderRadius: '50%', width: '6px', height: '6px', display: 'inline-block', marginRight: '4px' }} />
                {platform.name}
              </span>
            );
          })}
          {(!post.platformIds || post.platformIds.length === 0) && (
            <span style={{ fontSize: '0.65rem', color: '#64748b' }}>No platform selected</span>
          )}
        </div>

        <span className="post-date-wrapper">
          <Clock className="w-3.5 h-3.5" />
          {formatDate(post.createdAt)}
        </span>
      </div>
    </div>
  );
}

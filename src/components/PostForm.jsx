import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPostAsync, updatePostAsync } from '../store/postsSlice';
import { X, Send, Save, Check } from 'lucide-react';

export default function PostForm({ editingPost, onClose }) {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('draft');
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title || '');
      setContent(editingPost.content || '');
      setStatus(editingPost.status || 'draft');
      setSelectedPlatforms(editingPost.platformIds || []);
    } else {
      // Default to selecting all active platforms
      const activeIds = platforms.ids.filter(id => platforms.entities[id]?.active);
      setSelectedPlatforms(activeIds);
    }
  }, [editingPost, platforms]);

  const handleTogglePlatform = (id) => {
    if (selectedPlatforms.includes(id)) {
      setSelectedPlatforms(selectedPlatforms.filter(pId => pId !== id));
    } else {
      setSelectedPlatforms([...selectedPlatforms, id]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const postData = {
      title,
      content,
      status,
      platformIds: selectedPlatforms,
    };

    if (editingPost) {
      dispatch(updatePostAsync({ ...editingPost, ...postData }));
    } else {
      dispatch(addPostAsync(postData));
    }
    
    if (onClose) onClose();
  };

  return (
    <div className="glass-panel" style={{ border: '1px solid rgba(99, 102, 241, 0.2)', maxWidth: '550px', width: '100%', margin: '0 auto' }}>
      <div className="platforms-header">
        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#e2e8f0' }}>
          {editingPost ? '✏️ Edit Scheduled Post' : '📝 Compose Scheduled Post'}
        </h2>
        {onClose && (
          <button 
            onClick={onClose} 
            className="action-btn"
            style={{ padding: '0.25rem' }}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
        <div className="form-group">
          <label>Post Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Announcing our product release!"
            className="input-glass"
            style={{ padding: '0.65rem 0.85rem', fontSize: '0.875rem' }}
            required
          />
        </div>

        <div className="form-group">
          <label>Post Body</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your platform update here..."
            rows={4}
            className="input-glass"
            style={{ padding: '0.65rem 0.85rem', fontSize: '0.875rem', resize: 'none' }}
            required
          />
        </div>

        <div className="form-group">
          <label>Publish To</label>
          <div className="platform-selector-group">
            {platforms.ids.map(id => {
              const platform = platforms.entities[id];
              if (!platform) return null;
              
              const isSelected = selectedPlatforms.includes(id);
              const isDisabled = !platform.active;

              return (
                <button
                  key={id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleTogglePlatform(id)}
                  className={`selector-tag ${isSelected && !isDisabled ? 'selected' : ''}`}
                  title={isDisabled ? `${platform.name} is deactivated` : `Toggle ${platform.name}`}
                >
                  <span 
                    style={{ 
                      backgroundColor: isDisabled ? '#475569' : platform.color,
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%',
                      display: 'inline-block'
                    }}
                  />
                  {platform.name}
                  {isSelected && !isDisabled && <Check className="w-3.5 h-3.5 text-indigo-400" style={{ marginLeft: '4px' }} />}
                </button>
              );
            })}
          </div>
          {selectedPlatforms.length === 0 && (
            <p style={{ color: '#fbbf24', fontSize: '0.7rem', marginTop: '0.25rem' }}>⚠️ Please select at least one platform.</p>
          )}
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label>Publish Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="input-glass"
              style={{ padding: '0.65rem 0.85rem', fontSize: '0.875rem' }}
            >
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              type="submit"
              disabled={selectedPlatforms.length === 0}
              className="btn-primary"
              style={{ width: '100%', padding: '0.65rem 0.85rem', fontSize: '0.875rem', height: 'fit-content' }}
            >
              {editingPost ? (
                <>
                  <Save className="w-4 h-4" /> Save Post Changes
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Create and Queue
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

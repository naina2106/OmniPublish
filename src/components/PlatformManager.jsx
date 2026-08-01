import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  togglePlatformActive, 
  addPlatform, 
  deletePlatform 
} from '../store/platformsSlice';
import { 
  Plus, 
  Trash2, 
  Globe, 
  Check, 
  Layers 
} from 'lucide-react';
import { Twitter, Linkedin, Facebook, Instagram } from './Icons';

const iconMap = {
  Twitter: Twitter,
  Linkedin: Linkedin,
  Facebook: Facebook,
  Instagram: Instagram,
  Globe: Globe
};

export default function PlatformManager() {
  const dispatch = useDispatch();
  const platforms = useSelector((state) => state.platforms);
  const posts = useSelector((state) => state.posts);

  // Form states for adding custom channel
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#8b5cf6');
  const [iconName, setIconName] = useState('Globe');

  const getPostCountForPlatform = (platformId) => {
    return posts.ids.filter(id => {
      const post = posts.entities[id];
      return post && post.platformIds && post.platformIds.includes(platformId);
    }).length;
  };

  const handleAddPlatform = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addPlatform({ name, icon: iconName, color }));
    setName('');
    setShowAddForm(false);
  };

  return (
    <div className="glass-panel">
      <div className="platforms-header">
        <div className="flex-items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h2 style={{ fontSize: '1rem', fontWeight: 600, color: '#e2e8f0' }}>Publishing Platforms</h2>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="action-btn"
          style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}
        >
          <Plus className="w-3.5 h-3.5" style={{ marginRight: '0.25rem' }} />
          {showAddForm ? 'Cancel' : 'Add Channel'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddPlatform} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1rem' }}>
          <div className="form-group">
            <label>Platform Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mastodon, Threads"
              className="input-glass"
              style={{ padding: '0.5rem', fontSize: '0.85rem' }}
              required
            />
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Icon Representation</label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="input-glass"
                style={{ padding: '0.5rem', fontSize: '0.85rem' }}
              >
                <option value="Globe">Web / Globe</option>
                <option value="Twitter">Twitter / X</option>
                <option value="Linkedin">LinkedIn</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
              </select>
            </div>
            <div className="form-group">
              <label>Theme Color</label>
              <div className="flex-items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  style={{ width: '40px', height: '40px', border: 'none', background: 'none', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#94a3b8', textTransform: 'uppercase' }}>{color}</span>
              </div>
            </div>
          </div>
          <button type="submit" className="btn-primary" style={{ padding: '0.5rem', fontSize: '0.85rem' }}>
            Save Platform Channel
          </button>
        </form>
      )}

      <div className="platforms-list">
        {platforms.ids.map((id) => {
          const platform = platforms.entities[id];
          if (!platform) return null;
          
          const IconComponent = iconMap[platform.icon] || Globe;
          const activePosts = getPostCountForPlatform(id);

          return (
            <div
              key={id}
              className="platform-row"
              style={{ opacity: platform.active ? 1 : 0.5 }}
            >
              <div className="platform-info">
                <div
                  className="platform-icon-wrapper"
                  style={{
                    backgroundColor: platform.active ? `${platform.color}15` : '#1e293b',
                    color: platform.active ? platform.color : '#64748b'
                  }}
                >
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="platform-meta">
                  <h3>{platform.name}</h3>
                  <p>
                    {activePosts} {activePosts === 1 ? 'associated post' : 'associated posts'}
                  </p>
                </div>
              </div>

              <div className="platform-actions">
                <button
                  onClick={() => dispatch(togglePlatformActive(id))}
                  className={`action-btn ${platform.active ? 'active' : ''}`}
                  title={platform.active ? 'Disable Channel' : 'Enable Channel'}
                >
                  <Check className="w-4 h-4" />
                </button>
                
                {/* Prevent deleting default platform tags to keep demo robust */}
                {!['tw', 'li', 'fb', 'ig'].includes(id) && (
                  <button
                    onClick={() => dispatch(deletePlatform(id))}
                    className="action-btn danger"
                    title="Delete Custom Channel"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

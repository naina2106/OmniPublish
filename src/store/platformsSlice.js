import { createSlice } from '@reduxjs/toolkit';

const initialPlatforms = [
  { id: 'tw', name: 'Twitter / X', icon: 'Twitter', color: '#1DA1F2', active: true },
  { id: 'li', name: 'LinkedIn', icon: 'Linkedin', color: '#0A66C2', active: true },
  { id: 'fb', name: 'Facebook', icon: 'Facebook', color: '#1877F2', active: true },
  { id: 'ig', name: 'Instagram', icon: 'Instagram', color: '#E1306C', active: true },
];

const initialState = {
  ids: initialPlatforms.map(p => p.id),
  entities: initialPlatforms.reduce((acc, p) => {
    acc[p.id] = p;
    return acc;
  }, {}),
};

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    togglePlatformActive: (state, action) => {
      const id = action.payload;
      if (state.entities[id]) {
        state.entities[id].active = !state.entities[id].active;
      }
    },
    addPlatform: (state, action) => {
      const { name, icon, color } = action.payload;
      const id = name.toLowerCase().replace(/\s+/g, '-');
      if (!state.entities[id]) {
        state.ids.push(id);
        state.entities[id] = { id, name, icon, color, active: true };
      }
    },
    updatePlatform: (state, action) => {
      const { id, name, icon, color } = action.payload;
      if (state.entities[id]) {
        state.entities[id] = { ...state.entities[id], name, icon, color };
      }
    },
    deletePlatform: (state, action) => {
      const id = action.payload;
      state.ids = state.ids.filter(pId => pId !== id);
      delete state.entities[id];
    }
  },
});

export const { togglePlatformActive, addPlatform, updatePlatform, deletePlatform } = platformsSlice.actions;
export default platformsSlice.reducer;

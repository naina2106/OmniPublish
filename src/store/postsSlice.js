import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Helper for artificial delay
const delay = (ms = 800) => new Promise(resolve => setTimeout(resolve, ms));

const mockInitialPosts = [
  { 
    id: 'post-1', 
    title: '🚀 Launching our new Web Platform!', 
    content: 'We are absolutely thrilled to announce the beta launch of our centralized management system. Seamless integration across channels starting today!', 
    platformIds: ['tw', 'li'], 
    status: 'published', 
    createdAt: '2026-08-01T10:00:00.000Z' 
  },
  { 
    id: 'post-2', 
    title: 'Weekly Product Update ⚡', 
    content: 'Our development cycle has ended with major improvements to client state normalization. Check out how Redux Toolkit simplifies local entity storage.', 
    platformIds: ['tw', 'li', 'fb'], 
    status: 'draft', 
    createdAt: '2026-08-01T14:30:00.000Z' 
  }
];

// Async Thunks
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  await delay(1000);
  return mockInitialPosts;
});

export const addPostAsync = createAsyncThunk('posts/addPostAsync', async (newPost) => {
  await delay(800);
  const post = {
    ...newPost,
    id: `post-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  return post;
});

export const updatePostAsync = createAsyncThunk('posts/updatePostAsync', async (updatedPost) => {
  await delay(800);
  return updatedPost;
});

export const deletePostAsync = createAsyncThunk('posts/deletePostAsync', async (postId) => {
  await delay(600);
  return postId;
});

const initialState = {
  ids: [],
  entities: {},
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // Sync actions if needed (e.g. state reset or immediate local edits)
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.ids = action.payload.map(p => p.id);
        state.entities = action.payload.reduce((acc, p) => {
          acc[p.id] = p;
          return acc;
        }, {});
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Add Post
      .addCase(addPostAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(addPostAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const post = action.payload;
        state.ids.unshift(post.id); // Add to beginning
        state.entities[post.id] = post;
      })
      .addCase(addPostAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Update Post
      .addCase(updatePostAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(updatePostAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const post = action.payload;
        if (state.entities[post.id]) {
          state.entities[post.id] = post;
        }
      })
      .addCase(updatePostAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Delete Post
      .addCase(deletePostAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(deletePostAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const id = action.payload;
        state.ids = state.ids.filter(pId => pId !== id);
        delete state.entities[id];
      })
      .addCase(deletePostAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { clearError } = postsSlice.actions;
export default postsSlice.reducer;

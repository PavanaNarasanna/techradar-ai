import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Async Thunk: Fetch initial list
export const fetchTechnologies = createAsyncThunk(
  'tech/fetchTechnologies',
  async () => {
    const response = await axios.get(`${API_BASE}/technologies`);
    return response.data;
  }
);

// Async Thunk: Fetch AI Insights for a specific tech
export const fetchAiInsight = createAsyncThunk(
  'tech/fetchAiInsight',
  async (techName) => {
    const response = await axios.post(`${API_BASE}/ai-analyze`, { techName });
    return response.data;
  }
);

const techSlice = createSlice({
  name: 'tech',
  initialState: {
    list: [],
    selectedCategory: 'All',
    aiInsights: {}, // Stores insights key-value pairs (e.g., { React: {...} })
    loadingTechId: null, // Tracks which card is running AI query
    status: 'idle'
  },
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch List
      .addCase(fetchTechnologies.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTechnologies.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      // Fetch AI Insights
      .addCase(fetchAiInsight.pending, (state, action) => {
        state.loadingTechId = action.meta.arg;
      })
      .addCase(fetchAiInsight.fulfilled, (state, action) => {
        state.loadingTechId = null;
        state.aiInsights[action.payload.techName] = action.payload;
      })
      .addCase(fetchAiInsight.rejected, (state) => {
        state.loadingTechId = null;
      });
  }
});

export const { setSelectedCategory } = techSlice.actions;
export default techSlice.reducer;
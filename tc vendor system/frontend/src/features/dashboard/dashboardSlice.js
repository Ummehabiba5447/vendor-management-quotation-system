import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

export const fetchDashboardSummary = createAsyncThunk('dashboard/fetchSummary', async () => {
  const res = await api.get('/dashboard/summary');
  return res.data;
});

export const fetchRecentActivity = createAsyncThunk('dashboard/fetchActivity', async () => {
  const res = await api.get('/dashboard/activity');
  return res.data;
});

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    summary: { total_vendors: 0, active_quotations: 0, pending_quotations: 0, approved_quotations: 0 },
    activity: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardSummary.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchDashboardSummary.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.summary = action.payload;
      })
      .addCase(fetchDashboardSummary.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchRecentActivity.fulfilled, (state, action) => {
        state.activity = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
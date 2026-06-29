import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

export const fetchVendors = createAsyncThunk('vendors/fetchAll', async (search) => {
  const res = await api.get('/vendors', { params: search ? { search } : {} });
  return res.data;
});

export const addVendor = createAsyncThunk('vendors/add', async (vendorData) => {
  const res = await api.post('/vendors', vendorData);
  return res.data;
});

export const updateVendor = createAsyncThunk('vendors/update', async ({ id, data }) => {
  const res = await api.put(`/vendors/${id}`, data);
  return res.data;
});

export const deleteVendor = createAsyncThunk('vendors/delete', async (id) => {
  await api.delete(`/vendors/${id}`);
  return id;
});

// Laravel's JsonResource wraps responses in { data: ... } — this helper
// unwraps that without breaking if a payload ever comes back unwrapped.
const unwrap = (payload) => payload?.data ?? payload;

const vendorSlice = createSlice({
  name: 'vendors',
  initialState: { list: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendors.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchVendors.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = unwrap(action.payload);
      })
      .addCase(fetchVendors.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addVendor.fulfilled, (state, action) => {
        state.list.unshift(unwrap(action.payload));
      })
      .addCase(updateVendor.fulfilled, (state, action) => {
        const updated = unwrap(action.payload);
        const idx = state.list.findIndex((v) => v.id === updated.id);
        if (idx !== -1) state.list[idx] = updated;
      })
      .addCase(deleteVendor.fulfilled, (state, action) => {
        state.list = state.list.filter((v) => v.id !== action.payload);
      });
  },
});

export default vendorSlice.reducer;
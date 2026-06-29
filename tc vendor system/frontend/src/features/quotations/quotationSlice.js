import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosInstance';

const unwrap = (payload) => payload?.data ?? payload;

// Quotation requests — the "ask" sent out to one or more vendors
export const fetchQuotationRequests = createAsyncThunk('quotations/fetchRequests', async () => {
  const res = await api.get('/quotation-requests');
  return res.data;
});

export const fetchQuotationRequest = createAsyncThunk('quotations/fetchRequest', async (id) => {
  const res = await api.get(`/quotation-requests/${id}`);
  return res.data;
});

export const createQuotationRequest = createAsyncThunk(
  'quotations/createRequest',
  async ({ title, description, vendor_ids }) => {
    const res = await api.post('/quotation-requests', { title, description, vendor_ids });
    return res.data;
  }
);

// Quotations — each vendor's individual response to a request
export const fetchQuotations = createAsyncThunk('quotations/fetchAll', async (status) => {
  const res = await api.get('/quotations', { params: status ? { status } : {} });
  return res.data;
});

export const submitQuotation = createAsyncThunk(
  'quotations/submit',
  async ({ id, amount, submission_date }) => {
    const res = await api.patch(`/quotations/${id}/submit`, { amount, submission_date });
    return res.data;
  }
);

export const updateQuotationStatus = createAsyncThunk(
  'quotations/updateStatus',
  async ({ id, status }) => {
    const res = await api.patch(`/quotations/${id}/status`, { status });
    return res.data;
  }
);

const quotationSlice = createSlice({
  name: 'quotations',
  initialState: {
    requests: [],         // all quotation requests (RFQs), for a list view
    activeRequest: null,  // one request + its vendor responses, for the comparison page
    list: [],             // flat list of responses, for the quotation history table
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuotationRequests.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchQuotationRequests.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.requests = unwrap(action.payload);
      })
      .addCase(fetchQuotationRequests.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      .addCase(fetchQuotationRequest.fulfilled, (state, action) => {
        state.activeRequest = unwrap(action.payload);
      })

      .addCase(createQuotationRequest.fulfilled, (state, action) => {
        state.requests.unshift(unwrap(action.payload));
      })

      .addCase(fetchQuotations.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchQuotations.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = unwrap(action.payload);
      })
      .addCase(fetchQuotations.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      .addCase(submitQuotation.fulfilled, (state, action) => {
        const updated = unwrap(action.payload);
        const idx = state.list.findIndex((q) => q.id === updated.id);
        if (idx !== -1) state.list[idx] = updated;
      })

      .addCase(updateQuotationStatus.fulfilled, (state, action) => {
        const updated = unwrap(action.payload);
        const idx = state.list.findIndex((q) => q.id === updated.id);
        if (idx !== -1) state.list[idx] = updated;

        if (state.activeRequest?.quotations) {
          const reqIdx = state.activeRequest.quotations.findIndex((q) => q.id === updated.id);
          if (reqIdx !== -1) state.activeRequest.quotations[reqIdx] = updated;
        }
      });
  },
});

export default quotationSlice.reducer;
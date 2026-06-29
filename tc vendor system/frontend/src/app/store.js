import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import vendorReducer from '../features/vendors/vendorSlice';
import quotationReducer from '../features/quotations/quotationSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
 
export const store = configureStore({
  reducer: {
    auth: authReducer,
    vendors: vendorReducer,
    quotations: quotationReducer,
    dashboard: dashboardReducer,
  },
});
 
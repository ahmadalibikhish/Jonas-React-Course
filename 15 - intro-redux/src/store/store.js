import { configureStore } from '@reduxjs/toolkit';

import accountSlice from './slices/accountSlice';
import customerSlice from './slices/customerSlice';

const store = configureStore({
    reducer: {
        account: accountSlice,
        customer: customerSlice,
    },
});

export default store;

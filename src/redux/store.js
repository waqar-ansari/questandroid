import {configureStore} from '@reduxjs/toolkit';
import contactsTableSlice from './slice/contactsTableSlice';
import authReducer from './slice/authSlice';

export const store = configureStore({
  reducer: {
    // app: contactsTableSlice,
    contactsTable: contactsTableSlice,
    auth: authReducer,
  },
});

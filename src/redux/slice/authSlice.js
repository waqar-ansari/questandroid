import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null, // Stores user login details
    isLoggedIn: false, // Tracks login status
  },
  reducers: {
    setLoginDetails: (state, action) => {
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
    },
  },
});

export const { setLoginDetails, logout } = authSlice.actions;

export default authSlice.reducer;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const getAllData = createAsyncThunk(
  'getAllData',
  async ({ staffid,is_admin }, { rejectWithValue }) => { // Adjust destructuring to only pull staffId

    


    try {
      // Create a FormData object
      const formData = new FormData(); // Rename to avoid overwriting
      formData.append('staffid', staffid);
      formData.append('is_admin', is_admin);
      formData.append('no_of_records', 1000);

      // Send the FormData directly in the request body
      const response = await fetch(
        'https://questrealestatecrm.com/admin/api_controller/get_contacts_data',
        // 'https://crm.questrealestate.ae/admin/api_controller/get_contacts_data',
        {
          method: 'POST',
          headers: {
            'Authorization':
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
          },
          body: formData, // Pass the FormData instance
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const result = await response.json();

      return result;
    } catch (error) {
      return rejectWithValue(error.message || 'Something went wrong'); // Return error message
    }
  }
);

const contactsTableSlice = createSlice({
  name: 'contactsTable',
  initialState: {
    contacts: [],
    loading: false,
    error: null,
  },
  extraReducers: builder => {
    builder
      .addCase(getAllData.pending, state => {
        state.loading = true;
      })
      .addCase(getAllData.fulfilled, (state, action) => {
        state.loading = false;
        state.contacts = action.payload;
      })
      .addCase(getAllData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default contactsTableSlice.reducer;

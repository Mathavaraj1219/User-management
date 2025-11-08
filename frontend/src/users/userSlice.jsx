import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../api/axios';


export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const res = await API.get('/user');
  return res.data;
});

export const addUser = createAsyncThunk('users/addUser', async (userData) => {
  const res = await API.post('/user', userData);
  return res.data;
});

export const updateUser = createAsyncThunk('users/updateUser', async (Data) => {
  const res = await API.put(`/user/${Data.id}`,Data.data);
  return res.data;
});

export const deleteUser = createAsyncThunk('users/deleteUser', async (id) => {
  await API.delete(`/user/${id}`);
  return id;
});

const userSlice = createSlice({
  name: 'users',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const idx = state.items.findIndex(t => t._id === action.payload._id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t._id !== action.payload);
      });
  }
});

export default userSlice.reducer;

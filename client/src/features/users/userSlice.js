
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../app/api';

// GET USERS
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const response = await API.get('/users');
    return response.data;
  }
);

// ADD USER
export const createUser = createAsyncThunk(
  'users/createUser',
  async (userData) => {
    const response = await API.post('/users', userData);
    return response.data.user;
  }
);

// UPDATE USER
export const editUser = createAsyncThunk(
  'users/editUser',
  async ({ id, userData }) => {
    const response = await API.put(`/users/${id}`, userData);
    return response.data.user;
  }
);

// DELETE USER
export const removeUser = createAsyncThunk(
  'users/removeUser',
  async (id) => {
    await API.delete(`/users/${id}`);
    return id;
  }
);

const userSlice = createSlice({
  name: 'users',

  initialState: {
    users: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })

      .addCase(editUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(
          (user) => user._id === action.payload._id
        );

        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })

      .addCase(removeUser.fulfilled, (state, action) => {
        state.users = state.users.filter(
          (user) => user._id !== action.payload
        );
      });
  },
});

export default userSlice.reducer;

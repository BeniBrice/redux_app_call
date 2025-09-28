import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { UsersState } from "./types";
import userApi from "../api/userApi";
import type { User } from "../../../models/user_models";

const initialState: UsersState = {
  users: [],
  isLoading: false,
  hasError: false,
  error: undefined,
};

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const users: Array<User> = await userApi();
  return users;
});

const userSlice = createSlice({
  name: "users",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.hasError = false;
        state.error = undefined;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.users = action.payload;
        state.hasError = false;
        state.error = undefined;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.hasError = true;
        state.error = action.error.message || "error";
      })
      .addMatcher(
        (action) =>
          action.type === fetchUsers.fulfilled.type ||
          action.type === fetchUsers.rejected.type,
        (state) => {
          state.isLoading = false;
        }
      );
  },
});

export default userSlice.reducer;

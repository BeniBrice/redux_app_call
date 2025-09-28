import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import postApi from "../api/post_api";
import type { postState } from "./types";

//initial state of the posts data

const initialState: postState = {
  isLoading: false,
  hasError: false,
  error: undefined,
  postData: {
    totalPages: 0,
    postData: [],
  },
};

export const fetchPost = createAsyncThunk(
  "post/fecthPost",
  async ({ currentPage, userId }: { currentPage: string; userId?: string }) => {
    const posts = await postApi({ curretPage: currentPage, userId: userId });
    return posts;
  }
);

const postSlice = createSlice({
  name: "posts",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPost.pending, (state) => {
        state.isLoading = true;
        state.hasError = false;
        state.error = undefined;
      })
      .addCase(fetchPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.hasError = false;
        state.error = undefined;
        const { totalPages, result } = action.payload;
        state.postData = { totalPages: totalPages, postData: result };
      })
      .addCase(fetchPost.rejected, (state, action) => {
        state.isLoading = false;
        state.hasError = true;
        state.error = action.error.message;
      });
  },
});

export default postSlice.reducer;

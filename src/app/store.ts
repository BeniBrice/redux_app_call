import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users_list/redux/userSlice";
import postReducer from "../features/post_list/redux/post_slicer";

export const store = configureStore({
  reducer: {
    user: userReducer,
    post: postReducer,
  },
});

// Get the type of our store variable
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore["dispatch"];

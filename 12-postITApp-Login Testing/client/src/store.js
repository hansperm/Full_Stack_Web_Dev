import { configureStore } from "@reduxjs/toolkit";
import UseReducer from "./Features/UserSlice";
import PostReducer from "./Features/postSlice";

export const store = configureStore({
  reducer: { users: UseReducer,
  posts:PostReducer},
});

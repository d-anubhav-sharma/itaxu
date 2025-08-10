import { configureStore, createSlice } from "@reduxjs/toolkit";
import type { User } from "../models/User.tsx";

const iTaxUSlice = createSlice({
  name: "ITaxU",
  initialState: {
    loggedInUser: {} as User,
  },
  reducers: {
    setLoggedInUser: (state, action) => {
      state.loggedInUser = action.payload;
    },
  },
});

export const iTaxUStore = configureStore({
  reducer: {
    iTaxU: iTaxUSlice.reducer,
  },
});

export const { setLoggedInUser } = iTaxUSlice.actions;

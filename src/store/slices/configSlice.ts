import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../root";
import { authApi } from "../api/authApi";
import { closeSession } from "./systemSlice";

interface InitialState {
  paper_dimension: 48 | 80;
}

const initialState: InitialState = {
  paper_dimension: 48,
};

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers: {
    setPaperDimension(state, action) {
      state.paper_dimension = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(closeSession, () => initialState)
    
    .addMatcher(authApi.endpoints.logout.matchFulfilled, () => initialState)
      .addMatcher(authApi.endpoints.logout.matchRejected, () => initialState)
  },
});

export const { setPaperDimension } = configSlice.actions;

export const configReducer = configSlice.reducer;

//Selectors
export const selectConfigs = (state: RootState) => state.config;

import { createSlice } from "@reduxjs/toolkit";

import {  User } from "../../services/Interfaces";
import { authApi } from "../api/authApi";
import { RootState } from "../root";
import { closeSession, refreshSession } from "./systemSlice";
import { registerApi } from "../api/registerApi";




interface InitialState {
  
  user: User | undefined;
  // business: Business | undefined | null;
  isAuth: boolean;
  // plan?: string;
  // branches?: Branch[] | null;
  // currentBranch: number | null;
}



const initialState: InitialState = {
  user: undefined,
  isAuth: false,
  // plan: "",
};

const slice = createSlice({
  name: "register",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(closeSession, () => initialState)
      .addCase(refreshSession, (state) => {
        state.isAuth = true;
      })
      .addMatcher(
        registerApi.endpoints.getUser.matchFulfilled,
        (state, action) => {
          state.user = action.payload;
        }
      )
      
     
      .addMatcher(
        authApi.endpoints.register.matchFulfilled,
        (state, {payload}) => {
          state.isAuth = payload;
        }
      )
    
  },
});

export default slice.reducer;

export const selectCurrentUser = (state: RootState) => state.register.user;

export const selectRegisterAuth = (state:RootState) => state.register.isAuth;


/*import { createAction, createSlice } from "@reduxjs/toolkit";
import { AuthToken, ResponseTokenRegister } from "../../services/Interfaces";
import { authApi } from "../api/authApi";
import { RootState } from "../root";

interface InitialState {
 
  registerToken:ResponseTokenRegister | null
}

const initialState: InitialState = {
  
  registerToken:null
};

export const closeSession = createAction("closeSession");
export const refreshSession = createAction<AuthToken>("refreshSession");



const slice = createSlice({
  name: "registerSystem",
  initialState: initialState,
  reducers: {
    setRegisterTokens: (state, { payload }) => {
      console.log("payload (tokens redux)", payload);
      state.registerToken = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(closeSession, () => initialState)
      .addCase(refreshSession, (state, { payload }) => {
        console.log("payload (refresh session)", payload);
        state.registerToken = payload;
      });
    // .addMatcher(
    //  authApi.endpoints.login.matchFulfilled,
    //    (state: { sessionTokens: any; }, { payload }: any) => {
    //     state.sessionTokens = payload;
    //   }
    // );
  },
});

export const { setRegisterTokens } = slice.actions;

export const SelectToken = (state:RootState) => state.registerSystem.registerToken
export default slice.reducer;
*/
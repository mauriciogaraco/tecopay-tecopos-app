import {
  configureStore,
  ThunkAction,
  Action,
  combineReducers,
} from "@reduxjs/toolkit";
import systemSlice from "./slices/systemSlice";
//import economicCyclesSlice from "./slices/economicCyclesSlice";
//import areaSlice from "./slices/areaSlice";
import sessionSlice from "./slices/sessionSlice";
//import operationFormSlice from "./slices/operationFormSlice";
import { authApi } from "./api/authApi";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
} from "redux-persist";


import { api } from "./api/api";
import { mediaApi } from "./api/mediaApi";
import { configReducer } from "./slices/configSlice";

import { apiPay } from "./api/apiPay";
import cardSlice from "./slices/cardSlice";


const persistConfig = {
  key: "root",
  storage: AsyncStorage,

  whitelist: ["system", "session", "config", "cards"],
};

const rootReducer = combineReducers({
  system: systemSlice,
  session: sessionSlice,
  cards: cardSlice,

  config: configReducer,

  [api.reducerPath]: api.reducer,
  [apiPay.reducerPath]: apiPay.reducer,

  [mediaApi.reducerPath]: mediaApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat([api.middleware, mediaApi.middleware, apiPay.middleware]),
});

export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

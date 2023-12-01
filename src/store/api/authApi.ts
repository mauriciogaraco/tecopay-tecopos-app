//import crashlytics from "@react-native-firebase/crashlytics";
import { api } from "./api";
import { closeSession, setSessionTokens } from "../slices/systemSlice";
import {
  Area,
  AuthToken,
  ResponseTokenRegister,
  User,
} from "../../services/Interfaces";
import crashlytics from "@react-native-firebase/crashlytics";
import {
  InitialDataInterface,
  // EditUserDataInterface,
  LoginArgs,
  RegisterArgs,
} from "../intefaces";

export const authApi = api.injectEndpoints({
  endpoints(build) {
    return {
      login: build.mutation<boolean, LoginArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const authToken = await baseQuery({
              url: "/identity/login",
              method: "POST",
              data: arg,
            });
            console.log("authToken", authToken);
            if (authToken.data) {
              const tokens = authToken.data as AuthToken;

              dispatch(setSessionTokens(tokens));
              return { data: true };
            }
            return { error: authToken.error };
          } catch (error) {
            crashlytics().log("Something failed while logging in the user");
            crashlytics().recordError(error as any);
            console.log("error login", error);
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["UNAUTHORIZED"] : []),
      }),
      register: build.mutation<boolean, RegisterArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const authToken = await baseQuery({
              url: "/identity/user/register",
              method: "POST",
              data: arg,
            });
            console.log("authToken", authToken);
            if (authToken.data) {
              const tokens = authToken.data as ResponseTokenRegister;
              console.log("tokens (login before dispatch)", tokens.jwt);
              dispatch(setSessionTokens(tokens.jwt));
              return { data: true };
            }
            return { error: authToken.error };
          } catch (error) {
            crashlytics().log("Something failed while register  the user");
            crashlytics().recordError(error as any);
            console.log("error login", error);
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["UNAUTHORIZED"] : []),
      }),
      logOut: build.mutation<null, void>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const authToken = await baseQuery({
              url: "/identity/logout",
              data: {},
              method: "POST",
            });
            dispatch(closeSession());
            return { error: authToken.error };
          } catch (error) {
            dispatch(closeSession());
            crashlytics().log("Something failed while logout  the user");
            crashlytics().recordError(error as any);
            console.log(error);
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["UNAUTHORIZED"] : []),
      }),
      logout: build.mutation<null, void>({
        query: () => ({
          url: "/identity/logout",
          data: {},
          method: "POST",
        }),
        invalidatesTags: ["Session"],
      }),
      changeBusiness: build.mutation<null, void>({
        queryFn: () => ({ data: null }),
      }),

      getMyUser: build.query<User, void>({
        query: () => ({
          url: `/identity/user`,
          method: "GET",
        }),
        providesTags: ["User"],
      }),

      refreshToken: build.mutation({
        query: (token) => ({
          url: `/identity/refresh-token`,
          data: { refresh_token: token },
          method: "POST",
        }),
        invalidatesTags: ["Session"],
      }),

      loadInitialData: build.query<InitialDataInterface, void>({
        async queryFn(arg, api, extraOptions, baseQuery) {
          return await Promise.all([
            baseQuery({
              url: `/identity/user`,
              method: "GET",
            }),
          ])
            .then((res) => {
              return {
                data: {
                  user: res[0]?.data as User,
                },
              };
            })
            .catch((err) => ({ error: err }));
        },
        providesTags: ["Session"],
      }),
      /* editUser: build.mutation<User, EditUserDataInterface>({
        query: (data) => ({
          url: `/identity/security/user`,
          data: data,
          method: "PATCH",
        }),
        invalidatesTags: ["User"],
      }),*/
    };
  },
  overrideExisting: true,
});

export const {
  useLoginMutation,
  useGetMyUserQuery,
  useLogoutMutation,
  useLogOutMutation,
  useRefreshTokenMutation,
  useLazyLoadInitialDataQuery,
  // useEditUserMutation,
  useRegisterMutation,
} = authApi;

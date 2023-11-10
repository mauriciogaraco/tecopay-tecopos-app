//import crashlytics from "@react-native-firebase/crashlytics";
import { api } from "./api";
import { closeSession, setSessionTokens } from "../slices/systemSlice";
import {
  Area,
  AuthToken,
  User,


} from "../../services/Interfaces";
import { RootState } from "../root";
import {
  EditUserDataInterface,
  GlobalDataInterface,
  LoginArgs,
  MeasureInterface,
  RegisterArgs,
} from "../intefaces";
import { apiPay } from "./apiPay";

export const registerApi = apiPay.injectEndpoints({
  endpoints(build) {
    return {
      register: build.mutation<boolean, RegisterArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const authToken = await baseQuery({
              url:   "/user/register",
              method: "POST",
              data: arg,
            });
            console.log('authToken', authToken)
            if (authToken.data) {
              const tokens = authToken.data as AuthToken;
              console.log('tokens (login before dispatch)', tokens)
              dispatch(setSessionTokens(tokens));
              return { data: true };
            }
            return { error: authToken.error };
          } catch (error) {
          //  crashlytics().log("Something failed while logging in the user");
           // crashlytics().recordError(error as any);
console.log('error login', error)         ;
   return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["UNAUTHORIZED"] : []),
      }),
     

      /* 
      loadBusinessData: build.query<Partial<GlobalDataInterface>, void>({
        async queryFn(arg, { getState }, extraOptions, baseQuery) {
          const state = getState() as RootState;
          const branch = state.business.currentBranch;
          return await Promise.all([
            baseQuery({
              url: `/security/user`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/my-business`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/my-branches`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/area?isActive=true&all_data=true`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/productcategory`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/salescategory`,
              method: "GET",
            }),
            baseQuery({
              url: `/administration/measures`,
              method: "GET",
            }),
            baseQuery({
              url: `/sales/statusorder`,
              method: "GET",
            }),
          ])
            .then((res) => {
              if (branch) {
                return {
                  data: {
                    // user: res[0]?.data as User,
                    business: res[1]?.data as Business,
                    // branches: res[2]?.data as Branch[],
                    areas: res[3]?.data as PaginatedResponse<Area>,
                    productCategory: res[4]
                      ?.data as PaginatedResponse<ProductCategory>,
                    salesCategory: res[5]
                      ?.data as PaginatedResponse<SalesCategory>,
                    measures: res[6]?.data as Array<MeasureInterface>,
                    orderStatus: res[7]?.data as Array<any>,
                  },
                };
              } else {
                return {
                  data: {
                    user: res[0]?.data as User,
                    business: res[1]?.data as Business,
                    branches: res[2]?.data as Branch[],
                    areas: res[3]?.data as PaginatedResponse<Area>,
                    productCategory: res[4]
                      ?.data as PaginatedResponse<ProductCategory>,
                    salesCategory: res[5]
                      ?.data as PaginatedResponse<SalesCategory>,
                    measures: res[6]?.data as Array<MeasureInterface>,
                    orderStatus: res[7]?.data as Array<any>,
                  },
                };
              }
            })
            .catch((err) => ({ error: err }));
        },
        providesTags: ["Session"],
      }), */
      getUser: build.query<User,void>({
        query: () => ({
          url: `/user/all`,
          method: "GET",
        }),
        providesTags: ["User"],
      }),
    /*  getBusiness: build.query<Business, void>({
        query: () => ({
          url: `/administration/my-business`,
          method: "GET",
        }),
        providesTags: ["Business"],
      }),*/
     /* getBranches: build.query({
        query: () => ({
          url: `/administration/my-branches`,
          method: "GET",
        }),
        providesTags: ["Branch"],
      }),    */
   
    };
  },
  overrideExisting: true,
});

export const {
  useRegisterMutation,
  useGetUserQuery,
  
} = registerApi;

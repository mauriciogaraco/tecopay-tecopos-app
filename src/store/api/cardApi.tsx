

import { Area, AuthToken, User } from "../../services/Interfaces";
import { RootState } from "../root";
import {
 
  DataOfCard,
  DataOfOperations,
  PostCardArgs,
  TransferArgs,
} from "../intefaces";

import { apiPay } from "./apiPay";
import { parseTwoDigitYear } from "moment";

export const cardsApi = apiPay.injectEndpoints({
  endpoints(build) {
    return {
      getCard: build.query<DataOfCard, void>({
        query: () => ({
          url: `/card/mycards`,
          method: "GET",
        }),
        providesTags: ["Card"],
      }),
      getOperations: build.query<DataOfOperations, number | string>({
        query: (cardId) => ({
          url: `/accountopp/?accountoppId=${cardId}`,
          method: "GET",
        }),
        providesTags: ["Card"],
      }),

      request: build.mutation<boolean, PostCardArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const cardRequest = await baseQuery({
              url: "/cardRequest/newRequest",
              method: "POST",
              data: arg,
            });

            if (cardRequest.data) {
              return { data: true };
            }
            return { error: cardRequest.error };
          } catch (error) {
            //  crashlytics().log("Something failed while logging in the user");
            // crashlytics().recordError(error as any);
            
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["Card"] : []),
      }),
      transfer: build.mutation<boolean, TransferArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const transferRequest = await baseQuery({
              url: "/account/transfer",
              method: "POST",
              data: arg,
            });

            if (transferRequest.data) {
              return { data: true };
            }
            return { error: transferRequest.error };
          } catch (error) {
            //  crashlytics().log("Something failed while logging in the user");
            // crashlytics().recordError(error as any);
            
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["Card"] : []),
      }),
    };
  },
  overrideExisting: true,
});

export const {
   useGetCardQuery, 
   useGetOperationsQuery,
  useRequestMutation,
   useTransferMutation ,
  
  } = cardsApi;

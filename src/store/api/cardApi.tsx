

import crashlytics from "@react-native-firebase/crashlytics";
import {
 
  DataOfCard,
  DataOfOperations,
  EditMinAmount,
  EditPinArg,
  Operations,
  PayQrArgs,
  PostCardArgs,
  TransferArgs,
} from "../intefaces";

import { apiPay } from "./apiPay";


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
      getEntity: build.query<DataOfCard, void>({
        query: () => ({
          url: `/entity?allowCreateAccount=true`,
          method: "GET",
        }),
        providesTags: ["Card"],
      }),
      getOperations: build.query<Operations[], number | string>({
        query: (cardId) => ({
          url: `/account/${cardId}/operations`,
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
              crashlytics().log("Something failed while requesting the cards");
             crashlytics().recordError(error as any);
            
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["Card"] : []),
      }),

      editPin: build.mutation<boolean, EditPinArg>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const editPin = await baseQuery({
              url: "/card/editSecurityPin",
              method: "PATCH",
              data: arg,
            });

            if (editPin.data) {
              return { data: true };
            }
            return { error: editPin.error };
          } catch (error) {
              crashlytics().log("Something failed while editing security pin");
             crashlytics().recordError(error as any);
            
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["Card"] : []),
      }),
      editMinAmount: build.mutation<boolean, EditMinAmount>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const editAmount = await baseQuery({
              url: "/card/minAmount",
              method: "PATCH",
              data: arg,
            });

            if (editAmount.data) {
              return { data: true };
            }
            return { error: editAmount.error };
          } catch (error) {
              crashlytics().log("Something failed while edit min amount");
             crashlytics().recordError(error as any);
            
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
              crashlytics().log("Something failed while transfer the amount");
             crashlytics().recordError(error as any);
            
            return { error: error };
          }
        },
        invalidatesTags: (result) => (result ? ["Card"] : []),
      }),
      payQr: build.mutation<boolean, PayQrArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const payQrRequest = await baseQuery({
              url: "/accountopp/payQR",
              method: "POST",
              data: arg,
            });

            if (payQrRequest.data) {
              return { data: true };
            }
            return { error: payQrRequest.error };
          } catch (error) {
              crashlytics().log("Something failed in the pay with code QR ");
             crashlytics().recordError(error as any);
            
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
  useEditPinMutation,
  useEditMinAmountMutation,
  usePayQrMutation,
  } = cardsApi;





export interface Card {
  address:string,
  minAmountWithoutConfirmation:string;
  expiratedAt: string,
  color : string 
  id:string
  holderId?:string
  issueEntity?: string
  logo:any
}
export interface DataOfCard {
  currentPage:number,
  items:Card[]
}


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
  PostCardArgs,
} from "../intefaces";
import { cards } from "../../components/utils/MyCard";
import { apiPay } from "./apiPay";
import { parseTwoDigitYear } from "moment";

export const cardsApi = apiPay.injectEndpoints({
  endpoints(build) {
    return {
     
      getCard: build.query<DataOfCard,void>({
        query: () => ({
          url: `/card`,
          method: "GET",
        }),
        providesTags: ["Card"],
      }),
    
      request: build.mutation<boolean, PostCardArgs>({
        async queryFn(arg, { dispatch }, extraOptions, baseQuery) {
          try {
            const cardRequest = await baseQuery({
              url:   "/cardRequest",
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
console.log('error login', error)         ;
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
  useRequestMutation
 
} = cardsApi;



/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { cards } from '../../components/utils/MyCard';

// URL base de la API

// Definición del API
export const cardsApi = createApi({
  reducerPath: 'cardsApi',
  baseQuery: fetchBaseQuery({ baseUrl}),

  endpoints: (builder) => ({
    // Endpoint para obtener las tarjetas del usuario
    getCards: builder.query<cards[],void>({
      
      query: () => ({
        url:'/cards',
        method:'GET',
       
      })
    }),
  }),
});

// Exportación del hook para utilizar en los componentes
export const { useGetCardsQuery } = cardsApi;

*/









/*


interface Card {
  code:number,
  amount:number
}

 

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { MyCard, cards } from '../../components/utils/MyCard'
import { Card } from 'react-native-paper'




// Define a service using a base URL and expected endpoints
export const cardsApi = createApi({
  reducerPath: 'cardsApi',
  baseQuery: fetchBaseQuery({
     baseUrl: 'https://localhost:3000'
     }),
  endpoints: (builder) => ({
    getCards: builder.query<Card[],void>({
      query: () => `/cards`,
      
    }),
  }),
})

// Export hooks for usage in function components, which are
// auto-generated based on the defined endpoints
export const { useGetCardsQuery } = cardsApi

*/
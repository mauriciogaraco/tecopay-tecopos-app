
/*

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { cards } from '../../components/utils/MyCard';


export const cardsApi = createApi({
  reducerPath: 'cardsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
  tagTypes: ['Card'],
  endpoints: (builder) => ({
    getCard: builder.query<cards[], void>({
      query: () => 
      '/cards',
      providesTags: ['Card'],
    }),
  }),
});

export const { useGetCardQuery } = cardsApi;/*
 
interface Card {
  code:number,
  id:string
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
} from "../intefaces";
import { cards } from "../../components/utils/MyCard";
import { apiPay } from "./apiPay";

export const cardsApi = apiPay.injectEndpoints({
  endpoints(build) {
    return {
     
      getCard: build.query<Card,void>({
        query: () => ({
          url: `/card/all`,
          method: "GET",
        }),
        providesTags: ["Card"],
      }),
   /*  getBusiness: build.query<Business, void>({
        query: () => ({
          url: `/administration/my-business`,
          method: "GET",
        }),
        providesTags: ["Business"],
      }),*/
    /*  getBranches: build.query({
        query: () => ({
          url: `/administration/my-branches`,
          method: "GET",
        }),
        providesTags: ["Branch"],
      }),   */
   /*
      
    
    };
  },
  overrideExisting: true,
});

export const {
  
  useGetCardQuery,
 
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
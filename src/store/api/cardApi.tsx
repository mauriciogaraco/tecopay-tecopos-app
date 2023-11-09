/*import axios from "axios";
import { cards } from "../../components/utils/MyCard";




const fetchCards = async (): Promise<cards[]> => {
  try {
    const response = await axios.get<cards[]>('http://localhost:3000/cards');
    return response.data;
    
  } catch (error) {
    throw new Error('Unable to fetch cards');

  }
};

export {  fetchCards };

*/


/*
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { cards } from '../../components/utils/MyCard';

// URL base de la API
const baseUrl = 'http://localhost:3000';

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
export const { useGetCardsQuery } = cardsApi;*/
















/*

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { MyCard, cards } from '../../components/utils/MyCard'




// Define a service using a base URL and expected endpoints
export const cardsApi = createApi({
  reducerPath: 'cardsApi',
  baseQuery: fetchBaseQuery({
     baseUrl: 'https://localhost:3000'
     }),
  endpoints: (builder) => ({
    getCards: builder.query<cards,void>({
      query: () => `/cards`,
    
    }),
  }),
})

// Export hooks for usage in function components, which are
// auto-generated based on the defined endpoints
export const { useGetCardsQuery } = cardsApi

*/

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../root';
import { Card, cardsApi } from '../api/cardApi';




interface cards {

  cards:Card[] | null, 
  status:'idle'| 'success' | 'loading' | 'failed',
  error:boolean
}


const initialState = {
  cards: null,
  status: 'idle',
  error: false,
};

const cardSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
  
  },
  extraReducers: (builder) => {
    builder
     

  }
   
   
  
});


export const selectAllCards = (state: RootState) => state.cards.cards
export const getCardsStatus = (state: RootState) => state.cards.status;
export const getCardsError = (state: RootState) => state.cards.error;

export default cardSlice.reducer





/*
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { RootState } from '../root';

const CARD_URL = 'https://apidevpay.tecopos.com/api/v1';

export const fetchCards = createAsyncThunk(
  'card/fetchCard',
  async () => {
    const response = await axios.get(CARD_URL);
    return response.data;
  }
);
 interface CardState {
error: boolean
status : 'loading' | 'success' | 'failded' | 'idle'
cards: [],
 }
 
export interface cards {
  id:string,
  number: string;
  amount: number;
  bankName: string;
  color:string
}

const initialState :CardState= {
  cards: [],
  status: 'idle',
  error: false,
};


const cardsSlice = createSlice({
  name: 'card',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCards.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCards.fulfilled, (state, action) => {
        state.status = 'success';
        state.cards = action.payload;
      })
      .addCase(fetchCards.rejected, (state, action) => {
        state.status = 'failded';
        state.error = true
      });
  },
});
export const selectAllCards = (state:RootState) => state.cards.cards;
export const getCardStatus = (state:RootState) => state.cards.status
export const getCardError = (state:RootState) => state.cards.error


export default cardsSlice.reducer
*/

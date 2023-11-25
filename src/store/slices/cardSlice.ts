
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



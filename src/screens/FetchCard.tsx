



import React, { useEffect } from 'react';
import { View, Text ,Pressable } from 'react-native';

import {
  selectAllCards,
  getCardsStatus,
  getCardsError,
  fetchCards,
} from '../store/slices/CardSlices';
import { useAppSelector,useAppDispatch, } from '../store/hooks';
import { MyCard } from '../components/utils/MyCard';

export const FetchCard = () => {
  const dispatch = useAppDispatch();
  const cards = useAppSelector(selectAllCards);
  const cardsStatus = useAppSelector(getCardsStatus);
  const error = useAppSelector(getCardsError);

   useEffect(() => {
try {
    if (cardsStatus === 'idle') {
        dispatch(fetchCards());
      } 
}
  catch(eror) {
    console.log(eror);
  }
  }, [cardsStatus, dispatch]);

  let contentToDisplay;

  if (cardsStatus === 'loading') {
    contentToDisplay = <Text>Loading...</Text>;
  } else if (cardsStatus === 'success' && cards.length !==0) {
  { /* contentToDisplay = cards.map((data:any) => (
        <MyCard key={data.id} color={data.color} number={data.number} onPress={function (): void {

        } } monto={data.monto} vence={data.vence} entidad={data.entidad} logo={data.logo} />
    */} /* <View key={data.id}>
        <Text>{data.rocket_name}</Text>
        <Text>{data.description}</Text>
        <View style={{ borderBottomWidth: 1, borderBottomColor: 'gray' }} />
      </View>
    ));*/
    <Text>Cargo</Text>
  }
   else if (cardsStatus === 'failed') {
    contentToDisplay = <Text>Hubo error</Text>;
    console.log(error);
  }
  else if (cardsStatus === 'success' && cards.length === 0) {
    <Text>No hay tarjetas asociadas</Text>
  }

  return (
    <View>
      
      <Pressable onPress={() => console.log(cardsStatus)} style={{backgroundColor:'red',width:100, top:30, height:50}}>
       <Text>Traer cards</Text>  
        </Pressable>
      {contentToDisplay}
      
    </View>
   
  );
};


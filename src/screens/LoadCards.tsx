


/*
import { useAppSelector,useAppDispatch, } from '../store/hooks';
import { MyCard, cards } from '../components/utils/MyCard';
//import { useGetCardsQuery } from '../store/api/cardApi';
import { Pressable, Text } from 'react-native';
import { View } from 'moti';
import { useEffect, useState } from 'react';
//import { fetchCards} from '../store/api/cardApi';




export const LoadCard = () => {
 // const [cards, setCards] = useState<cards[]>([]);
//  const { data:cards,  isLoading, isError } = useGetCardsQuery();


/*



  if (isLoading) {
    return <Text>Cargando...</Text>;
  }

  if (isError) {
    return <Text>Ocurrió un error al cargar las tarjetas</Text>;
  }

  return (
    <View>
      {cards?.map((tarjeta: cards) => (
        <View key={tarjeta.id}>
          <Text>{tarjeta.code}</Text>
          <Text>{tarjeta.minAmountWithoutConfirmation}</Text>
          <Text>{tarjeta.color}</Text>
        </View>
      ))}
    </View>
  );
};
  const [cards, setCards] = useState<cards[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchCards();
        setCards(data);
        setLoading(false);
      } catch (error:any) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View>
        <Text>Loading cards...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View>
        <Text>Error: {error}</Text>
      </View>
    );
  }
return (
  <View>
      {cards.map((card) => (
        <View key={card.id} style={{marginVertical:29}}>
          <Text>Number: {card.code}</Text>
          <Text>Color: {card.color}</Text>
          <Text>Bank Name: {card.minAmountWithoutConfirmation}</Text>
        </View>
      ))}
    </View>*/
/*
) }
      /*
import { View ,Text} from "react-native";
import { useGetCardsQuery } from "../store/api/cardApi";
import { MyCard } from "../components/utils/MyCard";
import { Key } from "react";


export const LoadCard = () => {
  const { data: cards = [], isLoading, isError, error } = useGetCardsQuery();

    if (isLoading) {
       return <Text>Loading...</Text>;
    }
  
    if (isError) {
    return   <Text>Error: {isError}</Text>;
    }
 
  
  
 

  return (
<View>
    {cards.map((card: { id: Key | null | undefined; color: string; code: number; am: number; entity: string; }) => (
      <MyCard key={card.id} color={card.color} code={card.code} minAmountWithoutConfirmation={card.am} entity={card.entity} />
  ))}
   
   <Text>dwdd</Text>
  </View>

  
  );*/



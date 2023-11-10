import { useAppSelector,useAppDispatch, } from '../store/hooks';
import { MyCard, cards } from '../components/utils/MyCard';
//import { useGetCardsQuery } from '../store/api/cardApi';
import { Pressable, Text } from 'react-native';
import { View } from 'moti';
import { useEffect, useState } from 'react';
//import { fetchCards } from '../store/api/cardApi';
import { User } from '../services/Interfaces';
import { fetchCards } from '../store/api/userApi';



export const LoadUser = () => {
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
      {cards.map((card:cards) => (
        <View key={card?.id} style={{marginVertical:29}}>
          <Text>Number: {card?.code}</Text>
         
          <Text>Bank Name: {card.minAmountWithoutConfirmation}</Text>
        </View>
      ))}
    </View>
)
}
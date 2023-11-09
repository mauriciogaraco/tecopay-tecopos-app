import { useAppSelector,useAppDispatch, } from '../store/hooks';
import { MyCard, cards } from '../components/utils/MyCard';
//import { useGetCardsQuery } from '../store/api/cardApi';
import { Pressable, Text } from 'react-native';
import { View } from 'moti';
import { useEffect, useState } from 'react';
import { fetchCards } from '../store/api/cardApi';
import { User } from '../services/Interfaces';
import { fetchUser } from '../store/api/userApi';



export const LoadUser = () => {
  const [user, setUser] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchUser();
        setUser(data);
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
      {user.map((user) => (
        <View key={user.id} style={{marginVertical:29}}>
          <Text>Number: {user.email}</Text>
         
          <Text>Bank Name: {user.name}</Text>
        </View>
      ))}
    </View>
)
}
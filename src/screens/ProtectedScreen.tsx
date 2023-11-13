import React, { useEffect, useState } from 'react'
import { Text, View, Button ,Pressable, Image, StyleSheet , ScrollView, TouchableOpacity} from 'react-native'
import FocusAwareStatusBar from '../components/atoms/FocusAwareStatusBar'


import { stylesRegister } from './LoginScreen'
import { NavigationProp } from '@react-navigation/native';


import { useGetUserQuery,} from '../store/api/authApi'

import DispatchDetailsSkeleton from '../components/atoms/skeletons/MySkeleton'
import { ErrorPage } from '../components/containers/ErrorPage'
import { MessageError } from '../components/containers/MessageError'
import { Avatar } from 'react-native-paper'
import { useGetCardQuery } from '../store/api/cardApi'
import { selectAllCards } from '../store/slices/cardSlice'
import { MyCard } from '../components/utils/MyCard';
import { StackMenuProps } from '../Navigator/HomeNavigation';



type ProtectedScreenProps = {
  navigation : NavigationProp<StackMenuProps>
}
interface Props {
  message?: string | boolean;

}

export const ProtectedScreen = ({navigation}:ProtectedScreenProps,{message}:Props) =>  {

 const {data:User,isLoading} = useGetUserQuery()
// const {data:data  } = useGetCardQuery()
 //const [cards, setCards] = useState<cards[]>([]);
// const [loading, setLoading] = useState<boolean>(true);
 //const [error, setError] = useState<string | null>(null);

const {data:data ,isError,isSuccess} = useGetCardQuery()

 
  const handleProfilePress = () => {
    navigation.navigate('PerfilScreen');
  };

  const handlePress = () => {
console.log('DAY QUE SE RETORNA ');
console.log(data?.items)


  };/*
  const handleCardClick = (cardId: string) => {
    // Navegar a la pantalla de detalles al hacer clic en una tarjeta
    navigation.navigate('DetallesCardCreen', {
      cardId: data?.items.i,
    });
  };*/

  const handleNotifPress = () => {
    navigation.navigate('NotificationScreen');
  };/*
  const handleDetallesfPress = () => {
    navigation.navigate('DetallesCardScreen');
  };
 if(isError) {
 <Text>Se jodio</Text>
 }
 /*
if(isLoading) {
  return <DispatchDetailsSkeleton/>
}*/

  return (
    <View >
       <FocusAwareStatusBar
      barStyle={"dark-content"}
      backgroundColor="#ffffff"
      translucent={false}
    />
     <ScrollView
      style={stylesRegister.scrollViewContainer}
      showsVerticalScrollIndicator={false}
    >
        <View style={styles.container}>
        <Pressable style={styles.btnPerfil} onPress={ handleProfilePress}>
           {/* <Image  source={require('../assets/Screenshot_2023-07-15-10-32-16-115_com.facebook.lite.jpg')} 
            style={styles.perfil}  />*/}
            <Avatar.Icon size={50} icon="human" />
        </Pressable>
        <View style={styles.nombreContaine}>
        <Text style={styles.bienvenido}>¡Bienvenido!!!</Text>
        
        <Text style={styles.userName}> {User?.email} i : {User?.id}</Text>
       
        </View>
        <View>
           <Pressable onPress={ handleNotifPress} style={styles.btnNotif}>
             <Image source={require('../assets/icons8-bell-100.png')} style={{width:20, height:20}}/>
           </Pressable>
        </View>
        </View>
        
        <View>
          <Text style={styles.misTarjetas}>Mis tarjetas</Text>
         
        </View>
        <View>
      
             {
              data?.items?.map(card =>(
            
                <MyCard key={card.id} code={card.code} color='#be0f0f' 
                minAmountWithoutConfirmation={card.minAmountWithoutConfirmation}
                 vence={card.expiratedAt} 
                 onPress={()=> navigation.navigate('DetallesCardScreen',{
                  id:card.id,
                  amount:card.minAmountWithoutConfirmation
                 })}
                 />
              ))
              }
              {/*<View>
      {data?.items.map((card) => (
        <TouchableOpacity key={card.id} onPress={() => navigation.navigate('DetallesCardScreen',{
          id:card.id,
          amount:card.minAmountWithoutConfirmation
        })}

         style={{backgroundColor:'#E05E28', marginVertical:20}}>
          <View>
            <Text>ID: {card.id}</Text>
            <Text>Number: {card.code}</Text>
            <Text>Bank Name: {card.minAmountWithoutConfirmation}</Text>
          </View>
        </TouchableOpacity>
      ))}
      </View>*/}
                   <MyCard 
           color="#33B5D3" code={23899789039} minAmountWithoutConfirmation='3434.11'
  entity='Gelato' vence='11/25' logo={require('../assets/images/icon.png')}/> 
          {/* <MyCard onPress={handleDetallesfPress} 
            color="#E05E28" number="1234 5678 9101 1121" monto='3434.11'
             entidad='TecoPos' vence='11/25' logo={require('../assets/images/icon.png')}/>

           <MyCard onPress={handleDetallesfPress}  color="#be0f0f" 
           number="1234 5678 9101 1121" monto='3434.11'
            entidad='Aceña' vence='11/25' logo={require('../assets/images/aceñaLogo.jpeg')}/>
           
           <MyCard onPress={handleDetallesfPress}  
           color="#33B5D3" number="2356 0925 9101 2533" monto='3434.11'
  entidad='Gelato' vence='11/25' logo={require('../assets/images/icon.png')}/> */}
        
        </View>
        </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  container:{
    flexDirection:'row',
    margin:10,
    justifyContent:'space-between'
  },
 btnNotif:{
 backgroundColor:'#023E88',
 padding:10,
 borderRadius:100,
 width:40,
 alignItems:'center',
 justifyContent:'center',
 height:40,
 shadowColor:'#023E88',
 shadowOpacity:0.25,
 shadowRadius: 16.00,
 elevation:24,
 shadowOffset:{width:12, height:12}
 },
 btnPerfil :{
  padding:10,
  borderRadius:100,
  width:50,
  alignItems:'center',
  justifyContent:'center',
  height:50,
  shadowColor:'#000',
  shadowOpacity:0.25,
  shadowRadius: 16.00,
  elevation:24,
  shadowOffset:{width:12, height:12}
 },
 perfil:{
  width:50, height:50, borderRadius:100

 },
 nombreContaine:{
  flexDirection:'column',
  position:'absolute',
  left:65
 },
 bienvenido:{
  color:'#c1cccc',
  fontWeight:'bold'
 },
 userName:{
 fontSize:16,
 fontWeight:'bold',
 
 },
 misTarjetas:{
  fontSize:18,
  fontWeight:'bold',
  marginHorizontal:20,
  top:30,
  marginBottom:50
 }
})
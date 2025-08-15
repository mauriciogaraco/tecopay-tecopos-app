import {
  Text,
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Image,
  Dimensions
} from "react-native";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import { mask } from "react-native-mask-text";


import DispatchDetailsSkeleton from "../../components/atoms/skeletons/MySkeleton";

import { useGetCardQuery } from "../../store/api/cardApi";

import { MyCard } from "../../components/atoms/MyCard";
import { PlaceHolderCard } from "../../components/atoms/PlaceHolderCard";

import moment from "moment";
import { NavBar } from "../../components/atoms/NavBar";
import { StackScreenProps } from "@react-navigation/stack";
import { CardsParamsist, HomeParamList } from "../../Navigator/types";
import { useCallback, useEffect, useState } from "react";
import { Card } from "../../store/intefaces";
import BankCard from "../../components/atoms/BankCard";
import { stylesRegister } from "../Auth/LoginScreen";
import { palette } from "../../theme/colors";
import { Button } from "react-native-paper";

import LinearGradient from 'react-native-linear-gradient';
import { stylesHome } from "../home/ProtectedScreen";
import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";



interface MyCardsScreenProps
  extends StackScreenProps<CardsParamsist, "MyCardsScreen"> {}
interface Props {
  message?: string | boolean;
}

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const MyCardsScreen = ({ navigation }: MyCardsScreenProps) => {
 
  

  const { data: data,  isLoading , refetch, isFetching} = useGetCardQuery();

 const [load, setload] = useState<boolean>(false)
 const [acountActive, setacountActive] = useState(true)
 const [cardActive, setcardActive] = useState(false)

  const onRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if(!load){
      onRefresh();
      setload(true)
    }
  
  }, [])
 
  if (isLoading) {
    return <DispatchDetailsSkeleton />;
  }
 
  const handelAcount = () => {
    if(cardActive){
      setcardActive(false);
      setacountActive(true);
    }
   
    }

    const handelCard = () => {
      if(acountActive){
        setacountActive(false);
        setcardActive(true);
      }
      
      }

  const renderHeader = () => {
    if(data?.items.length === 0 || !data?.items) {
      return null
    }
    else {
      return  <Text style={stylesHome.misTarjetas}>Mis tarjetas</Text> 
    }
    }

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor={'#03045E'}
        translucent={false}
      />

<View style={stylesHome.containerStyle}>
          <View style={stylesHome.sliderContainerStyle}>
            <View style={{flexDirection:'row',marginLeft:-70, marginBottom:50}}>
            <Image
              source={require("../../../assets/logo-w-copia.png")}
              resizeMode="contain"
              resizeMethod="resize"
              style={stylesHome.logo}
            />
            <Text style={{fontSize:30, color:'#fff', marginTop:24, fontFamily:'Poppins-Medium'}}>Tecopay</Text>
            <View style={stylesHome.container}>
        <NavBar
          onProfile={() => {
            // navigation.dispatch(
            //   CommonActions.navigate({
            //     name: "ProfileNavigator",
            //   })
            // );
            //@ts-ignore
            navigation.navigate("ProfileNavigator", {
              screen: "PerfilScreen",
            });
          }}
          //@ts-ignore
          onNotifications={() => navigation.navigate("NotificationScreen")}
        />
      </View>
            </View>
          </View>
        </View>
   
     

      <View >
  
    {/*  <FlatList
          data={data?.items}
          renderItem={({ item }) => (
            <BankCard
              cardNumber={mask(item.address,"9999 9999 9999")}
           //   issueEntity={item.issueEntity}
              expirationDate={moment(item.expiratedAt).format("MM/YY")}
              //logo={logoEntity}
              cardAmount={
                !item.account.amount
                  ? 0
                  : item.account.amount
              }
              cardImage={require('../../../assets/ImagenTecoposCard.jpg')}
              onPress={() =>
                navigation.navigate("CardDetailsScreen", {
                  cardId: (item.id),
                  accountBalance: item.account.amount,
                  entityName: item.issueEntity || "Detalles",
                  id: Number(item.id),
                  code: item.address,
                acountAdress: item.account.address,
                expiratedAt: item.expiratedAt,
                holderName: item.holderName,
                barCode: item.barCode,
                })
              }
              //color={!item.color ? "#cfc6c6" : item.color}
            />
          )}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ renderHeader}
          ListEmptyComponent={
            <>
            <Text style={{textAlign:'center', fontSize:24, fontFamily:'Poppins-Medium'}}>Mis Tarjetas</Text>
         {  /* <PlaceHolderCard
              onRequest={() => navigation.navigate("RequestCardScreen")}
          /> 
       
            </>
          }
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={onRefresh} />
          }
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />*/}
        
     <Text style={{textAlign:'center', fontSize:24, fontFamily:'Poppins-Medium'}}>Mis productos</Text>

       <View style={{flexDirection:'row'
       ,justifyContent:'center',
       alignItems:'center',
       marginHorizontal:20,
       borderRadius:100,
       backgroundColor:'#f6f6f6',
       width: width* 0.9,
       marginVertical:10
       }}>
        <Button
         style={acountActive ? styles.buttonActive : styles.buttonDesactive}
         onPress={handelAcount}
         rippleColor={palette.icons}
         >
          <Text style={acountActive ? styles.textActive : styles.textDesactive}>Cuentas</Text>
        </Button>
        <Button
         style={cardActive ? styles.buttonActive : styles.buttonDesactive}
         rippleColor={palette.icons}
         onPress={handelCard}
         >
          <Text style={cardActive ? styles.textActive : styles.textDesactive}>Tarjetas</Text>
        </Button>
       </View>

       { !acountActive ?
       <>
         <BankCard
         cardNumber={mask(133134314418,"9999 9999 9999")}
      //   issueEntity={item.issueEntity}
         expirationDate={moment("2016-06-01T14:41:36-08:00").format("MM/YY")}
         //logo={logoEntity}
         cardAmount={
           678
         }
         cardImage={require('../../../assets/ImagenTecoposCard.jpg')}
         onPress={() =>
           navigation.navigate("CardDetailsScreen", {
             cardId: (12),
             accountBalance: 678,
             entityName: "Tecopos" || "Detalles",
             id: Number(12),
             code: 133134314418,
           acountAdress: 133134314418,
           expiratedAt: moment("2016-06-01T14:41:36-08:00").format("MM/YY"),
           holderName: "dev@tecopos",
           barCode: "21121f",
           })
         }
         //color={!item.color ? "#cfc6c6" : item.color}
       />
        <View style={{ alignItems:'center', marginTop:'70%' ,  }}>
        <Button
          mode="contained"
          buttonColor={palette.primary}
          rippleColor={palette.datesFilter}
          icon="plus" textColor="white"
          style={{  
            width: width *0.55,
             height: 60,
             borderRadius:100,
             alignItems:'center',
             justifyContent:'center',
             
         }}
          onPress={()=> navigation.navigate('RequestCardScreen')}
        >
          <Text style={{ color: "white", fontFamily:'Poppins-Medium', fontSize:19,
           justifyContent:'center',textAlign:'center',marginBottom:2 }}>Solicitar </Text>
        </Button>
        </View>
      </>
       :
       <>
           <MyCard 
       address="1234 5678 9101 1121" minAmountWithoutConfirmation={124}
        issueEntity='Aceña' vence='11/25' logo={require('../../../assets/images/aceñaLogo.jpeg')}/>
         <View style={{ alignItems:'center', marginTop:'12%' , flex:1 }}>
        <Button
          mode="contained"
          buttonColor={palette.primary}
          rippleColor={palette.datesFilter}
          icon="plus" textColor="white"
          style={{  
            width: width *0.55,
             height: 60,
             borderRadius:100,
             alignItems:'center',
             justifyContent:'center',
             
         }}
          onPress={()=> navigation.navigate('RequestAccountScreen')}
        >
          <Text style={{ color: "white", fontFamily:'Poppins-Medium', fontSize:19,
           justifyContent:'center',textAlign:'center',marginBottom:2 }}>Solicitar </Text>
        </Button>
   
      </View> 
       </>
       }

       
        
       
     {/* <MyCard
           color="#33B5D3" address="798809898" issueEntity="Gelato"
   vence='11/25' logo={require('../../../assets/images/Logo-Tecopos-fivicon.svg')}/> */}
        {/* <MyCard onPress={handleDetallesfPress}
            color="#E05E28" number="1234 5678 9101 1121" monto='3434.11'
             entidad='TecoPos' vence='11/25' logo={require('../assets/images/icon.png')}/>

           <MyCard onPress={handleDetallesfPress}  color="#be0f0f"
           number="1234 5678 9101 1121" monto='3434.11'
            entidad='Aceña' vence='11/25' logo={require('../assets/images/aceñaLogo.jpeg')}/>

          */}
      </View>
         
    </View>
  );
};
const styles = StyleSheet.create({
  buttonDesactive:{
 backgroundColor:'transparent',
 width: width * 0.45
  },
  buttonActive:{
    backgroundColor:palette.primary,
    width: width * 0.45
  },
  textActive:{
    color:'white'
  },
  textDesactive:{
    color:palette.darkGray
  }
})
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Image,
  Dimensions,
  ScrollViewBase,
  ScrollView
} from "react-native";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import { mask } from "react-native-mask-text";


import DispatchDetailsSkeleton from "../../components/atoms/skeletons/MySkeleton";

import { useGetCardQuery } from "../../store/api/cardApi";



import moment from "moment";
import { NavBar } from "../../components/atoms/NavBar";
import { StackScreenProps } from "@react-navigation/stack";
import { HomeParamList } from "../../Navigator/types";
import React, { useCallback, useEffect, useState } from "react";

import BankCard from "../../components/atoms/BankCard";
import { stylesRegister } from "../Auth/LoginScreen";
import { palette } from "../../theme/colors";
import { Fontisto } from "@expo/vector-icons";

import { PlaceHolderCard } from "../../components/atoms/PlaceHolderCard";
import { Button } from "react-native-paper";
import { MyCard } from "../../components/atoms/MyCard";




interface ProtectedScreenProps
  extends StackScreenProps<HomeParamList , "ProtectedScreen">  {}
interface Props {
  message?: string | boolean;
}

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const ProtectedScreen = ({ navigation }: ProtectedScreenProps) => {
 
  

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
 
 
  const renderHeader = () => {
    if(data?.items.length === 0 || !data?.items) {
      return null
    }
    else {
      return  <Text style={stylesHome.misTarjetas}>Mis tarjetas</Text> 
    }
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
            <View style={{flexDirection:'row', justifyContent:'space-between', marginHorizontal:20}}>
            <Text style={{fontFamily:'Poppins-Medium' , fontSize:16}}>Mis Tarjetas</Text>
            <Text style={{fontFamily:'Poppins-Medium', color:palette.primary}}>Ver más...</Text>
            </View>
            
            <PlaceHolderCard
              onRequest={() => navigation.navigate("RequestCardScreen")}
          /> 
       
            </>
          }
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={onRefresh} />
          }
          showsHorizontalScrollIndicator={true}
         // horizontal={true}
          showsVerticalScrollIndicator={false}
         // scrollEnabled
        />*/}
         <View style={{flexDirection:'row', justifyContent:'space-between'}}>
            <Text style={{fontFamily:'Poppins-Medium' , fontSize:16, marginHorizontal:20}}>Mis productos</Text>
            <Button style={{marginHorizontal:10}} rippleColor={palette.icons} onPress={()=> navigation.navigate('MyCardsScreen')}>
            <Text style={{fontFamily:'Poppins-Medium', color:palette.primary, fontSize:15}}
            >Ver más <Fontisto name="arrow-right" size={15} color={palette.primary}/></Text>
            </Button>
            </View>
        
        <View style={{flexDirection:'row', marginLeft:10 }}>
          <Button 
            buttonColor={acountActive ? palette.primary : '#fff' }
            rippleColor={palette.datesFilter}
            style={stylesHome.acountOrCards}
            onPress={handelAcount}
            labelStyle={!acountActive?{color:palette.primary}: {color:'#fff'}}
        >
             <Text>Cuentas</Text>
          </Button>
          <Button  
          onPress={handelCard}
          style={stylesHome.acountOrCards}
          buttonColor={cardActive ? palette.primary : '#fff' }
          labelStyle={!cardActive? {color:palette.primary}: {color:'#fff'}}
            rippleColor={palette.datesFilter}>
             <Text>Tarjetas</Text>
          </Button>
        </View>
    
          { acountActive ?
          <>
           <ScrollView scrollEnabled horizontal={true} showsHorizontalScrollIndicator={false}>
           <MyCard address={mask(133134314418,"9999 9999 9999")}
           vence={"Cuenta"}
            logo={require('../../../assets/images/aceñaLogo.jpeg')}
            color='#ffffff'
            minAmountWithoutConfirmation={279}
            issueEntity="TEcopos"

           />
            <MyCard address={mask(133134314418,"9999 9999 9999")}
           vence={moment("2016-06-01T14:41:36-08:00").format("MM/YY")}
            logo={require('../../../assets/images/icon.png')}
            color='#ffffff'
            minAmountWithoutConfirmation={279}
           />
           </ScrollView>
            </>
          :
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
          }
        
     


         <View style={!acountActive? { marginTop:'60%'}: { marginTop:'2%'}}>
         <Text style={{marginLeft:10, fontFamily:'Poppins-Medium',fontSize:18}}>     ¿Que deseas hacer ?</Text>
         <View style={{alignItems:'center', flexDirection:'row', justifyContent:'space-around'}}>
            <View style={stylesHome.card}>
              <View style={{alignItems:'center', justifyContent:'space-around'}}>
                <Fontisto name="credit-card" color={palette.primary} size={16}/>
                <Text style={{color:palette.primary, marginTop:10}}>Solicitar tarjeta</Text>
              </View>
            </View>
            <View style={stylesHome.card}>
              <View style={{alignItems:'center', justifyContent:'space-around'}}>
                <Fontisto name="arrow-swap" color={palette.primary} size={16}/>
                <Text style={{color:palette.primary, marginTop:10}}>Tranferir puntos</Text>
              </View>
            </View>
            <View style={stylesHome.card}>
              <View style={{alignItems:'center', justifyContent:'space-around'}}>
                <Fontisto name="shopping-store" color={palette.primary} size={16}/>
                <Text style={{color:palette.primary, marginTop:10}}>Pagar en Terminal</Text>
              </View>
            </View>
         </View>
         
          </View>   
         
      </View>
    </View>
  );
};
export const stylesHome = StyleSheet.create({
  acountOrCards:{
    marginHorizontal:5,
    borderRadius:6,
    height:37,
    width: width * 0.25,
    borderColor: palette.primary,
    borderWidth:1
  },
  container: {
    flex: 1,
    flexDirection: "row",
    marginTop:20,
    justifyContent: "space-between",
    marginLeft:20
  },
  btnNotif: {
  //  backgroundColor: "#023E88",
    padding: 10,
    borderRadius: 100,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    height: 40,

  },
  btnPerfil: {
    padding: 2,
    borderRadius: 100,
    width: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#33B5D3",
    height: 50,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16.0,
    elevation: 24,
    shadowOffset: { width: 12, height: 12 },
  },
  perfil: {
    width: 50,
    height: 50,
    borderRadius: 100,
  },
  nombreContaine: {
    flexDirection: "column",
    position: "absolute",
    left: 65,
  },
  bienvenido: {
    color: "#c1cccc",
    fontWeight: "bold",
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    fontFamily:'Poppins-Bold'
  },
  misTarjetas: {
    fontSize: 18,
    
    marginHorizontal: 20,
    top: 30,
    marginBottom: 50,
    fontFamily:'Poppins-Medium'
  },
// navBar 
  containerStyle: {
    alignSelf: "center",
    width: width ,
    overflow: "hidden",
    height: width *0.5,
    marginBottom: 30,
  },
  sliderContainerStyle: {
    backgroundColor: '#03045E',
    borderRadius: width,
    width: width * 2,
    height: width *2,
    // marginLeft: -(width / 2),
    position: "absolute",
    bottom: 0,
    overflow: "hidden",
    alignSelf: "center",
    justifyContent: "flex-end",
    // alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    // marginTop: 350,
     marginLeft: 235,
    alignSelf: "center",
    // backgroundColor: "pink",
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    width: width * 0.25,
   marginHorizontal: 'auto',
    shadowColor: '#000',
    marginTop:'5%',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});



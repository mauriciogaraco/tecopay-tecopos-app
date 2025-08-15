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
import { Fontisto, Ionicons } from "@expo/vector-icons";
  
  interface MyScreenProps
    extends StackScreenProps<CardsParamsist, "SuccessRequestAccount"> {}
  interface Props {
    message?: string | boolean;
  }
  
  const width = Dimensions.get("window").width;
  const height = Dimensions.get("window").height;
  
  export const SuccessRequestAccount = ({ navigation }: MyScreenProps) => {
   
    
  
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
     
       
  
        <View  style={{alignItems:'center', justifyContent:'space-evenly'}}>
         <View>
           <Ionicons size={160} name="checkmark-circle-outline" color={palette.primary}/>
         </View>
         <View style={{marginHorizontal: width *0.01}}>
            <Text style={{fontSize:30, fontFamily:'Poppins-Medium'}}>La cuenta se ha creado con éxito</Text>
         </View>
         <View style={{marginHorizontal: width *0.01,marginTop:'8%'}}>
            <Text style={{fontSize:16, fontFamily:'Poppins-Medium'}}>Le hemos enviado un mensaje de confirmación a su correo electrónico</Text>
         </View>
         <View>
         <Button
          mode="contained"
          buttonColor={palette.primary}
          rippleColor={palette.datesFilter}
           textColor="white"
          style={{  
            width: width *0.55,
             height: 60,
             borderRadius:100,
             alignItems:'center',
             justifyContent:'center',
             marginTop:'8%'
         }}
          onPress={()=> navigation.navigate('SuccessRequestAccount')}
        >
          <Text style={{ color: "white", fontFamily:'Poppins-Medium', fontSize:19,
           justifyContent:'center',textAlign:'center',marginBottom:2 }}>Continuar</Text>
        </Button>
        </View>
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
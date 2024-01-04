import {
    Text,
    View,
    StyleSheet,
    FlatList,
    RefreshControl,
    Image,
    Dimensions,
    Pressable
  } from "react-native";
  
  import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
  
  import { mask } from "react-native-mask-text";
  
  
  import DispatchDetailsSkeleton from "../../components/atoms/skeletons/MySkeleton";
  
  import { useGetCardQuery } from "../../store/api/cardApi";
  
  
  
  import moment from "moment";
  import { NavBar } from "../../components/atoms/NavBar";
  import { StackScreenProps } from "@react-navigation/stack";
  import { AuthenticationParamList, HomeParamList, ProfileParamList } from "../../Navigator/types";
  import { useCallback, useEffect, useState } from "react";
  
  import BankCard from "../../components/atoms/BankCard";
  import { stylesRegister } from "../Auth/LoginScreen";
  import { palette } from "../../theme/colors";
  import { Fontisto, Ionicons } from "@expo/vector-icons";
import { stylesPerfil } from "./PerfilScreen";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { useAppSelector } from "../../store/hooks";
import { stylesHome } from "../home/ProtectedScreen";
import { Button } from "react-native-paper";
  
  
  
  interface ProtectedScreenProps
    extends StackScreenProps<ProfileParamList, "SetProfileScreen"> {}
  interface Props {
    message?: string | boolean;
  }
  
  const width = Dimensions.get("window").width;
  const height = Dimensions.get("window").height;
  
  export const SetProfileScreen = ({ navigation }: ProtectedScreenProps) => {
   
    const user = useAppSelector(selectCurrentUser);
  
    const { data: data,  isLoading , refetch, isFetching} = useGetCardQuery();
  
   const [load, setload] = useState<boolean>(false)
  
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
      
      <View>
        <View style={{justifyContent:'flex-start', marginRight:width*0.8}}>
        <Button onPress={()=> navigation.navigate('PerfilScreen')} rippleColor={'#c1c1c1'}>
        <Fontisto size={18}  name="angle-left" color={'#363636'}/>
        </Button>
        </View>

        <Pressable style={styles.anotherAvatar}>
            <Text
              style={{
                fontSize: 70,
                color: "#fff",
                textAlign: "center",
                justifyContent: "center",
                fontFamily: "Poppins-Medium",
              }}
            >
              {user?.username.charAt(0).toUpperCase()}
            </Text>
          </Pressable>
          </View>

          <View style={{alignItems:'center', marginRight:30, marginTop:30}}>
             <View style={{flexDirection:'row'}}>
               <Ionicons name="person-outline" size={30} color={palette.primary} style={{marginRight:20}}/>
               <View >
               <Text style={styles.ProfileText}>Nombre y Apellidos</Text>
                <Text style={styles.settingText}>{user?.displayName || user?.username}</Text>
               </View>
               
             </View>
             <View style={{flexDirection:'row'}}>
               <Fontisto name="email" size={30} color={palette.primary} style={{marginRight:20}}/>
               <View >
               <Text style={styles.ProfileText}>Correo electrónico</Text>
                <Text style={styles.settingText}>{user?.email || user?.username}</Text>
               </View>
               
             </View>
             <View style={{flexDirection:'row'}}>
               <Fontisto name="mobile-alt" size={30} color={palette.primary} style={{marginRight:20}}/>
               <View >
               <Text style={styles.ProfileText}>Teléfono</Text>
                <Text style={styles.settingText}>{user?.email || user?.username}</Text>
               </View>
               
             </View>
          
            
          </View>
          <View style={{justifyContent:'center', alignItems:'center'}}>
          <Button
              style={[styles.btnLogIn]}
              mode="contained"
              buttonColor={palette.primary}
              rippleColor={palette.datesFilter}
              onPress={()=> console.log('Set Profile has been press')}
              textColor={palette.white}
              labelStyle={styles.textLogIn}
            >
             <Text>
                <Ionicons name="pencil-sharp" size={20} color={'white'}/> { "Editar Perfil"}</Text>
             
            </Button>
            </View>
      </View>
       
    );
  };
  const styles = StyleSheet.create({
    btnLogIn: {
        marginTop: 25,
        width: 260,
         height: 55,
         borderRadius:100,
         alignItems:'center',
         justifyContent:'center'
      },
      textLogIn: {
        marginBottom:2,
         fontSize: 16,
         
         justifyContent:'center',
         fontFamily:'Poppins-Medium'
       },

    anotherAvatar:{
        height: 100,
        backgroundColor: "#023E88",
        borderRadius: 100,
        width: 100,
        alignSelf: "center",
        borderWidth:2,
        borderColor:'#c1c1c1'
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
  settingText:{
    fontSize:16,
    fontFamily:'Poppins-Light'
  },
  ProfileText:{
    fontSize:18,
    fontFamily:'Poppins-Medium',
    marginTop:8
  }
  });
  
  
  
import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, Image, Pressable, Dimensions, } from "react-native";
import { palette } from "../../theme/colors";
import { useLogoutMutation } from "../../store/api/authApi";
import RenderItemNavList from "../../components/atoms/RenderItemNavList";

import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { NavigationProp } from "@react-navigation/native";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import { Loading } from "../../components/containers/Loading";


import { globals } from "../../theme/styles/global";
import { useDispatch } from "react-redux";
import { stylesHome } from "../home/ProtectedScreen";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import { Button, IconButton } from "react-native-paper";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

type PerfilScreenProps = {
  navigation: NavigationProp<any>;
};

export const PerfilScreen = ({ navigation }: PerfilScreenProps) => {
  const [logout, { isLoading }] = useLogoutMutation();
   const user = useAppSelector(selectCurrentUser);


  const dispatch = useDispatch();


  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
       <View style={stylesHome.containerStyle}>
          <View style={stylesHome.sliderContainerStyle}>
            <View style={{flexDirection:'row',marginLeft:200, marginBottom:50,}}>
            <Pressable style={stylesPerfil.avatar}>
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
                 <View style={{ marginTop:10, marginLeft:10,justifyContent:'space-between'}}>
                      <Text style={{fontSize:16, color:'#fff', 
                        fontFamily:'Poppins-Medium'}}>Desarrollador Pérez</Text>
                       <Text style={{fontSize:16, color:'#fff', 
                        fontFamily:'Poppins-Light'}}>dev@tecopos.com</Text>
                         <Text style={{fontSize:16, color:'#fff', 
                        fontFamily:'Poppins-Light'}}>+1 (898) 427-781-89</Text>
                 </View>
                
               <View >
            <Button onPress={()=> navigation.navigate('SetProfileScreen')} style={{marginTop:30}}>
               <Fontisto name="angle-right" color={'#fff'} size={20}/>
            </Button>
      </View>
            </View>
          </View>
        </View>
      <View style={[globals.container]}>
      
        {/*<Text style={styles.sectionTitle}>Perfil</Text>*/}

        {/*<RenderItemNavList
          text="Cerrar Sesión"
          onPress={() => logout()}
          icon={"sign-out-alt"}
        />*/}
        <Button
        rippleColor={'#c1c1c1'}
         onPress={()=> console.log('Press')} style={stylesPerfil.botonSPerfil} labelStyle={stylesPerfil.textBotonPerfil}>
          <Text>
          <Ionicons name="people-outline" size={19} color={palette.primary}/>
          {'  '} Beneficiarios
          </Text>    
            </Button>
            <Button
             rippleColor={'#c1c1c1'}
             onPress={()=> console.log('Press')} style={stylesPerfil.botonSPerfil} labelStyle={stylesPerfil.textBotonPerfil}>
          <Text>
          <Ionicons name="settings-outline" size={16} color={palette.primary}/>
          {'  '} Ajustes
          </Text>    
            </Button>
            <Button
             rippleColor={'#c1c1c1'}
             onPress={()=> logout()} style={stylesPerfil.botonSPerfil} labelStyle={stylesPerfil.textBotonPerfil}>
          <Text>
          <Ionicons name="md-power" size={17} color={palette.primary}/>
          {'  '} Cerrar sesión
          </Text>    
            </Button>

        <FocusAwareStatusBar
          barStyle={"dark-content"}
          backgroundColor= { palette.primary}
          translucent={false}
        />
      </View>

    </>
  );
};

export const stylesPerfil = StyleSheet.create({
  avatarContainer: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    marginBottom: 20,
    padding: 10,
  },
  avatarBtn: {
    height: 170,
    width: 170,
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    marginBottom: 20,
    padding: 10,
    backgroundColor: "#33b5d3",
    borderRadius: 100,
  },
  avatar: {
    height: 100,
    backgroundColor: "#023E88",
    borderRadius: 100,
    width: 100,
    alignSelf: "center",
    borderWidth:2,
    borderColor:'white'
  },
  username: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
    fontFamily: "Poppins-Medium",
  },
  subTitle: {
    textAlign: "center",
    fontSize: 15,
    fontFamily:'Poppins-Light'
  },
  botonSPerfil:{
    width: width,
    height:50,
    justifyContent:'center',
    borderBottomWidth: 1,
    borderColor:'#c1c1c1',
   alignItems:'flex-start',

  },
  textBotonPerfil:{
   color:'#000',
   fontSize:18,
   fontFamily:'Poppins-Light',
   marginLeft:30
  }
});
/*



*/

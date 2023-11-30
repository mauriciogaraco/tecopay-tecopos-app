import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, Image, Pressable, Button } from "react-native";
import { palette } from "../../theme/colors";
import { useLogoutMutation } from "../../store/api/authApi";
import RenderItemNavList from "../../components/atoms/RenderItemNavList";

import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { NavigationProp } from "@react-navigation/native";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { white } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import Icon from "react-native-paper/lib/typescript/components/Icon";
import { Fontisto } from "@expo/vector-icons";

import { LoadingPage } from "../../components/containers/LoadingPage";
import { Loading } from "../../components/containers/Loading";
import AvatarComponent from "../../components/atoms/AvatarComponent";
import { Avatar, IconButton } from "react-native-paper";
import { globals } from "../../theme/styles/global";
import { useDispatch } from "react-redux";

type PerfilScreenProps = {
  navigation: NavigationProp<any>;
};

export const PerfilScreen = ({ navigation }: PerfilScreenProps) => {
  const [logout, { isLoading }] = useLogoutMutation();
  const user = useAppSelector(selectCurrentUser);
const dispatch = useDispatch()

  
if(isLoading){
  return <Loading/>
}

  return (
    <>
    
        <View style={[globals.container]}>
      <View style={styles.avatarContainer}>
      
        <Pressable style={styles.avatar}>
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 70,
                color: "#fff",
                textAlign: "center",
                justifyContent: "center",
              }}
            >
              {user?.username.charAt(0).toUpperCase()}
            </Text> 
            </Pressable>   
        
            
         <Text style={styles.username}>{user?.displayName || user?.username }</Text>
          <Text style={styles.subTitle}>{user?.email }</Text>
      </View>
      {/*<Text style={styles.sectionTitle}>Perfil</Text>*/}
    
      <RenderItemNavList
        text="Cerrar Sesión"
        onPress={() => logout()}
        icon={"sign-out-alt"}
      />
     
     
      
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor='#ffffff'
        translucent={false}
      />
    </View>
      
    </>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontWeight: "500",
    marginLeft: 30,
    marginVertical: 5,
  },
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
    backgroundColor: palette.primary,
    borderRadius: 100,
    width: 100,
    alignSelf: "center",
  },
  username: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },
  subTitle: {
    // marginTop: 10,
    textAlign: "center",
    fontSize: 15,
   // color: palette.white,
  },
});
/*



*/

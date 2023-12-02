import React, { useEffect, useState } from "react";
import { Text, View, StyleSheet, Image, Pressable, Button } from "react-native";
import { palette } from "../../theme/colors";
import { useLogoutMutation } from "../../store/api/authApi";
import RenderItemNavList from "../../components/atoms/RenderItemNavList";

import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { NavigationProp } from "@react-navigation/native";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import { Loading } from "../../components/containers/Loading";


import { globals } from "../../theme/styles/global";


type PerfilScreenProps = {
  navigation: NavigationProp<any>;
};

export const PerfilScreen = ({ navigation }: PerfilScreenProps) => {
  const [logout, { isLoading }] = useLogoutMutation();
  const user = useAppSelector(selectCurrentUser);
<<<<<<< HEAD

=======
  const dispatch = useDispatch();
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <View style={[globals.container]}>
        <View style={styles.avatarContainer}>
          <Pressable style={styles.avatar}>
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

          <Text style={styles.username}>
            {user?.displayName || user?.username}
          </Text>
          <Text style={styles.subTitle}>{user?.email}</Text>
        </View>
        {/*<Text style={styles.sectionTitle}>Perfil</Text>*/}

        <RenderItemNavList
          text="Cerrar Sesión"
          onPress={() => logout()}
          icon={"sign-out-alt"}
        />

        <FocusAwareStatusBar
          barStyle={"dark-content"}
          backgroundColor="#ffffff"
          translucent={false}
        />
      </View>
<<<<<<< HEAD
      
    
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
      
=======
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
    </>
  );
};

const styles = StyleSheet.create({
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
    fontFamily: "Poppins-Medium",
  },
  subTitle: {
    textAlign: "center",
    fontSize: 15,
<<<<<<< HEAD
    fontFamily:'Poppins-Light'
   
=======
    fontFamily: "Poppins-Light",
    // color: palette.white,
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
  },
});
/*



*/

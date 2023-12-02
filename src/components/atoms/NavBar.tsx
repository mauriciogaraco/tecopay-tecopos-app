<<<<<<< HEAD
import React from 'react'
import { Pressable ,Text, StyleSheet, View, Image} from 'react-native'
import { useAppSelector } from '../../store/hooks';
import { selectCurrentUser } from '../../store/slices/sessionSlice';
import { useGetMyUserQuery } from '../../store/api/authApi';



=======
import React from "react";
import { Pressable, Text, StyleSheet, View, Image } from "react-native";
import { useGetMyUserQuery } from "../../store/api/authApi";
import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752

type NavBarProps = {
  onProfile: () => void;
  onNotifications: () => void;
};

export const NavBar = ({ onProfile, onNotifications }: NavBarProps) => {
  const user = useAppSelector(selectCurrentUser);

<<<<<<< HEAD
export const NavBar = ({onProfile, onNotifications}:NavBarProps) => {
   
  const user = useAppSelector(selectCurrentUser);
 
  return (
    <>
     <Pressable style={styles.btnPerfil} onPress={onProfile}>
          
          {!user?.avatar ? (
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 34,
                color: "#fff",
                textAlign: "center",
                justifyContent: "center",
              }}
            >
              {user?.username.charAt(0).toUpperCase()}
            </Text>
          ) : (
            user.avatar 
          )}
        </Pressable>
        <View style={styles.nombreContaine}>
          <Text style={styles.bienvenido}>¡Bienvenido!</Text>

          <Text style={styles.userName}>
            {" "}
            {user?.displayName || user?.username}{" "}
=======
  return (
    <>
      <Pressable style={styles.btnPerfil} onPress={onProfile}>
        {!user?.avatar ? (
          <Text
            style={{
              fontWeight: "bold",
              fontSize: 34,
              color: "#fff",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            {user?.username.charAt(0).toUpperCase()}
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
          </Text>
        ) : (
          user.avatar //poner el avatar component
        )}
      </Pressable>
      <View style={styles.nombreContaine}>
        <Text style={styles.bienvenido}>¡Bienvenido!</Text>

        <Text style={styles.userName}>
          {" "}
          {user?.username || user?.displayName}{" "}
        </Text>
      </View>
      <View></View>
      {/* <View>
          <Pressable onPress={onNotifications} style={styles.btnNotif}>
            <Image
              source={require("../../../assets/icons8-bell-100.png")}
              style={{ width: 20, height: 20 }}
            />
          </Pressable>
        </View>*/}
    </>
  );
};

const styles = StyleSheet.create({
<<<<<<< HEAD
    container: {
      flex: 1,
      flexDirection: "row",
      margin: 10,
      justifyContent: "space-between",
    },
    btnNotif: {
      backgroundColor: "#023E88",
      padding: 10,
      borderRadius: 100,
      width: 40,
      alignItems: "center",
      justifyContent: "center",
      height: 40,
      shadowColor: "#023E88",
      shadowOpacity: 0.25,
      shadowRadius: 16.0,
      elevation: 24,
      shadowOffset: { width: 12, height: 12 },
    },
    btnPerfil: {
      padding: 2,
      borderRadius: 100,
      width: 50,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#023E88",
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
      left: 55,
     marginTop:2
    },
    bienvenido: {
      color: "#c1cccc",
      fontWeight: "500",
      //fontFamily:'Poppins-Medium'
    },
    userName: {
      fontSize: 16,
     // fontWeight: "bold",
      fontFamily:'Poppins-Medium'
    },

  });
  
=======
  container: {
    flex: 1,
    flexDirection: "row",
    margin: 10,
    justifyContent: "space-between",
  },
  btnNotif: {
    backgroundColor: "#023E88",
    padding: 10,
    borderRadius: 100,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    shadowColor: "#023E88",
    shadowOpacity: 0.25,
    shadowRadius: 16.0,
    elevation: 24,
    shadowOffset: { width: 12, height: 12 },
  },
  btnPerfil: {
    padding: 2,
    borderRadius: 100,
    width: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#023E88",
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
  },
  misTarjetas: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 20,
    top: 30,
    marginBottom: 50,
  },
});
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752

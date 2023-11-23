import * as React from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  StyleSheet,
  Button,
  Pressable,
} from "react-native";
import { stylesCard } from "../../components/atoms/MyCard";
import { stylesRegister } from "../Auth/LoginScreen";
import { IconButton } from "react-native-paper";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { NavigationProp, RouteProp } from "@react-navigation/native";
<<<<<<< HEAD:src/screens/home/DetallesCardScreen.tsx

import { formatNumber } from "../../utils/utils";
import { MyOperations } from "../../components/atoms/MyOperations";
import { HomeParamList } from "../../Navigator/types";
import { StackScreenProps } from "@react-navigation/stack";
=======
import { formatNumber } from "../utils/utils";
//import { HomeParamList } from "../navigator/types";
import { StackScreenProps } from "@react-navigation/stack";
>>>>>>> 3d4a3ac7ce439fc2e390529ea0bc5b7ad24cf715:src/screens/DetallesCardScreen.tsx

interface DetallesScreenProps
  extends StackScreenProps<HomeParamList, "CardDetailsScreen"> {}

export const DetallesCardScreen = ({
  navigation,
  route,
}: DetallesScreenProps) => {
  const { cardId, accountBalance } = route.params;

  const handelPressPay = () => {
    navigation.navigate("PayScreen");
  };
  const handelPressTransfer = () => {
    navigation.navigate("TransferScreen");
  };
  const handelPressReceive = () => {
    navigation.navigate("RecieveScreen");
  };
  const handelPressSettings = () => {
    navigation.navigate("SettingsScreen");
  };

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={styles.container}>
        <ScrollView
          style={stylesRegister.scrollViewContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.montoContainer}>
            <Image
              source={require("../../../assets/logo.png")}
              style={styles.logoPuntos}
            />
            <Text style={styles.textMonto}>{formatNumber(1089.8)}</Text>
          </View>
          <View style={styles.OpeContainer}>
            <View style={styles.Operaciones}>
              <Pressable style={styles.btnOpe} onPress={handelPressPay}>
                <Image
                  source={require("../../../assets/icons8-plus-64.png")}
                  style={styles.iconsOpe}
                />
              </Pressable>
              <Text style={styles.textOperaciones}>Pagar</Text>
            </View>
            <View style={styles.Operaciones}>
              <Pressable style={styles.btnTransf} onPress={handelPressTransfer}>
                <Image
                  source={require("../../../assets/icons8-arrow-64.png")}
                  style={styles.arrowLeft}
                />
              </Pressable>
              <Text style={styles.textOperaciones}>Transferir</Text>
            </View>
            <View style={styles.Operaciones}>
              <Pressable style={styles.btnRecibir} onPress={handelPressReceive}>
                <Image
                  source={require("../../../assets/icons8-arrow-64.png")}
                  style={styles.arrowRight}
                />
              </Pressable>
              <Text style={styles.textOperaciones}>Recibir</Text>
            </View>
            <View style={styles.Operaciones}>
              <Pressable style={styles.btnNut} onPress={handelPressSettings}>
                <Image
                  source={require("../../../assets/icons8-production-order-96.png")}
                  style={styles.iconsOpe}
                />
              </Pressable>
              <Text style={styles.textOperaciones}>Ajustes</Text>
            </View>
          </View>

          <View style={{ marginTop: 15 }}>
            <Text style={styles.ultimasOPeraciones}>Últimas Operaciones</Text>
          </View>

          <View style={styles.historialContainer}>
            
              <MyOperations 
               amountOpe={1000}
               numberOpe="236"
               user="mauricio"
               fetchOpe="11/11/23"
               amountColor="green"

               
               sourceOpe ={require('../../../assets/icons8-arrow-64.png')}
              
              />
            
         <MyOperations 
          amountOpe={-2333}
          numberOpe="256"
          user="mauricio"
          fetchOpe="11/12/23"
          amountColor="red"

          
          sourceOpe ={require('../../../assets/icons8-arrow-64.png')}
         />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  arrowLeft: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-40deg" }],
  },
  arrowRight: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "130deg" }],
  },
  OpeContainer: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  Operaciones: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  montoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoPuntos: {
    borderRadius: 100,
    width: 25,
    height: 25,
    marginRight: 10,
    marginTop: 2,
    marginLeft: 5,
  },
  textMonto: {
    color: "#2d2d2d",
    fontWeight: "700",
    fontSize: 25,
  },
  ultimasOPeraciones: {
    fontWeight: "700",
    fontSize: 18,
    marginLeft: 5,
  },
  textOperaciones: {
    fontWeight: "800",
    fontSize: 14,
    marginLeft: 5,
    marginTop: 3,
  },
  iconsOpe: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  btnOpe: {
    borderRadius: 100,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0077B2",
  },
  btnTransf: {
    borderRadius: 100,
    width: 50,
    height: 50,
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0096C7",
  },
  btnRecibir: {
    borderRadius: 100,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00B4D8",
  },
  btnNut: {
    borderRadius: 100,
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#023E88",
  },
  historial: {
    width: "96%",
    height: 66,

    borderBottomWidth: 2,
    borderColor: "#969696",
    justifyContent: "center",
    marginHorizontal: 4,
  },
  historialContainer: {
    // marginTop: 10,
  },
  recibirHistorial: {
    borderRadius: 100,
    width: 35,
    height: 35,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00CC66",
  },
  pagadoHistorial: {
    borderRadius: 100,
    width: 42,
    height: 42,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#CC0000",
  },
});

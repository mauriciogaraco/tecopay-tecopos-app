import * as React from "react";
import {
  Text,
  View,
  Image,
  ScrollView,
  StyleSheet,
  Button,
  Pressable,
  FlatList,
} from "react-native";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { NavigationProp, RouteProp } from "@react-navigation/native";

import { MyOperations } from "../../components/atoms/MyOperations";
import { HomeParamList } from "../../Navigator/types";
import { StackScreenProps } from "@react-navigation/stack";
import { formatNumber } from "../../utils/utils";
import OperationSkeleton from "../../components/atoms/skeletons/OperationSkeleton";
import { useGetOperationsQuery } from "../../store/api/cardApi";

interface DetallesScreenProps
  extends StackScreenProps<HomeParamList, "CardDetailsScreen"> {}

export const DetallesCardScreen = ({
  navigation,
  route,
}: DetallesScreenProps) => {

    const { data: data, isError, isSuccess, isLoading } = useGetOperationsQuery();

  const { cardId, accountBalance,entityName } = route.params;

  const handelPressPay = () => {
    navigation.navigate("PayScreen");
  };
  const handelPressTransfer = () => {
    navigation.navigate("TransferScreen",{
      cardId: cardId,
      entityName:entityName
    });
  };
  const handelPressReceive = () => {
    navigation.navigate("RecieveScreen",{
      cardId: cardId,
      accountBalance : accountBalance,
      entityName:entityName
    });
  };
  const handelPressSettings = () => {
    navigation.navigate("SettingsScreen");
  };
  if(isLoading){
    return <OperationSkeleton/>
  }

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={styles.container}>
        
          <View style={styles.montoContainer}>
            <Image
              source={require("../../../assets/logo.png")}
              style={styles.logoPuntos}
            />
            <Text style={styles.textMonto}>{formatNumber(accountBalance)}</Text>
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
          <FlatList
          data={data?.items}
          renderItem={({ item }) => (
            <MyOperations
            amountOpe={item.amount}
            numberOpe="236"
            user={item.account.name}
            fetchOpe={item.createdAt}
            amountColor={(item.amount > 0)? styles.textMore : styles.textLess}
            sourceOpe={require("../../../assets/icons8-arrow-64.png")}
            buttonOpe={(item.amount > 0)? styles.earnHistorial: styles.paymentHistorial}
            arrowOpe={(item.amount > 0)? styles.arrowRight : styles.arrowLeft}
            signOpe={(item.amount > 0)? '':'-'}
          />
          )}
          keyExtractor={(item) => item.id}
         
          ListEmptyComponent={
           <Text style={{justifyContent:'center',textAlign:'center', marginTop:20}}>No Hay Operaaciones</Text>
          }
        />
            
       
           {/* <MyOperations
              amountOpe={-2333}
              numberOpe="256"
              user="mauricio"
              fetchOpe="11/12/23"
              amountColor="red"
              sourceOpe={require("../../../assets/icons8-arrow-64.png")}
              arrowOpe={styles.arrowLeft}
            />*/}

          </View>
        
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  textLess:{
    fontSize: 19,
     color: '#CC0000',
      marginTop: 6
  },
  textMore:{
    fontSize: 19,
     color: '#00CC66',
      marginTop: 6
  },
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
  earnHistorial: {
    borderRadius: 100,
    width: 35,
    height: 35,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#00CC66",
  },
  paymentHistorial: {
    borderRadius: 100,
    width: 35,
    height: 35,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#CC0000",
  },
});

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
import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { ButtonOperation } from "../../components/atoms/ButtonOperation";

interface DetallesScreenProps
  extends StackScreenProps<HomeParamList, "CardDetailsScreen"> {}

export const DetallesCardScreen = ({
  navigation,
  route,
}: DetallesScreenProps) => {
  const { cardId, accountBalance,entityName } = route.params;
    const { data: data, isError, isSuccess, isLoading } = useGetOperationsQuery(cardId);

    const user = useAppSelector(selectCurrentUser);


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
  const renderItem = ({item}:any) => {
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
           
            
              <ButtonOperation
               onOperation={handelPressPay}
               textOpe="Pagar"
               ImageOpe={require('../../../assets/icons8-plus-64.png')}
               colorButtonOpe={styles.btnOpe}
               iconOpe={styles.iconsOpe}
              />
               <ButtonOperation
               onOperation={handelPressTransfer}
               textOpe="Transferir"
               ImageOpe={require('../../../assets/icons8-arrow-64.png')}
               colorButtonOpe={styles.btnTransf}
               iconOpe={styles.arrowLeft}
              />
               <ButtonOperation
               onOperation={handelPressReceive}
               textOpe="Recibir"
               ImageOpe={require('../../../assets/icons8-arrow-64.png')}
               colorButtonOpe={styles.btnRecibir}
               iconOpe={styles.arrowRight}
              />
              <ButtonOperation
               onOperation={handelPressSettings}
               textOpe="Ajustes"
               ImageOpe={require('../../../assets/icons8-production-order-96.png')}
               colorButtonOpe={styles.btnNut}
               iconOpe={styles.iconsOpe}
              />
          </View>
   
         <View style={{marginTop:10}}>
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
          ListHeaderComponent={() => (
            <Text style={styles.ultimasOPeraciones}>Mis tarjetas</Text>
          )}
          ListEmptyComponent={
           <Text style={{justifyContent:'center',textAlign:'center', marginTop:40, fontSize:20,fontWeight:'600'}}>No hay Operaciones</Text>
          }
        />
        </View>
            
       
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
    tintColor:'white'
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
    marginVertical:50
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

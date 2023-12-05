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
  Dimensions,
  RefreshControl,
} from "react-native";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { NavigationProp, RouteProp } from "@react-navigation/native";

import NfcManager, { NfcEvents } from 'react-native-nfc-manager';

import { MyOperations } from "../../components/atoms/MyOperations";
import { HomeParamList } from "../../Navigator/types";
import { StackScreenProps } from "@react-navigation/stack";
import { formatDate, formatNumber } from "../../utils/utils";
import OperationSkeleton from "../../components/atoms/skeletons/OperationSkeleton";
import { useGetOperationsQuery } from "../../store/api/cardApi";
import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import { ButtonOperation } from "../../components/atoms/ButtonOperation";
import { PlaceHolderOpe } from "../../components/atoms/PlaceHolderOpe";
import { useCallback, useEffect, useState } from "react";


interface DetallesScreenProps
  extends StackScreenProps<HomeParamList, "CardDetailsScreen"> {}

  const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;


export const DetallesCardScreen = ({
  navigation,
  route,
}: DetallesScreenProps) => {
  const { cardId, accountBalance,entityName, id ,code,  expiratedAt} = route.params;

    const { data: data, isLoading ,refetch,isFetching} = useGetOperationsQuery(cardId);

    const [hasNfc, setHasNFC ] = useState<any>(null);

    const onRefresh = useCallback(() => {
      refetch();
    }, [refetch]);
   

    useEffect(() => {
      const checkIsSupported = async () => {
        const deviceIsSupported = await NfcManager.isSupported()
  
        setHasNFC(deviceIsSupported);

      }
  
      checkIsSupported()
    }, [])

  const handelPressPay = () => {
    navigation.navigate("PayScreen");
  };
  const handelPressTransfer = () => {
    navigation.navigate("TransferScreen",{
      cardId: cardId,
      entityName:entityName,
      code:code
    });
  };
  const handelPressReceive = () => {
    navigation.navigate("RecieveScreen",{
      cardId: cardId,
      accountBalance : accountBalance,
      entityName:entityName,
      code: code
    });
  };
  const handelPressSettings = () => {
    navigation.navigate("SettingsScreen",{
      expiratedAt: expiratedAt,
      entityName:entityName,
      code: code
    });
  };
  if(isLoading){
    return <OperationSkeleton/>
  }
  const renderHeader = () => {
    if(data?.length === 0 || !data) {
      return null
    }
    else {
      return  <Text style={styles.textOperaciones}>Mis Operaciones</Text> 
    }
    }
 
  

  return (
    <View style={{flex:1}}>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={styles.container}>
        
          <View style={styles.montoContainer}>
         {entityName === 'Tecopos' ?   <Image
              source={require("../../../assets/logo.png")}
              style={styles.logoPuntos}
            />: <Text style={styles.textPts}>Ptos:  </Text>} 
            <Text style={styles.textMonto}>{formatNumber(accountBalance)}</Text>
          </View>
          <View style={styles.OpeContainer}>
           
            
           { /*  <ButtonOperation
               onOperation={handelPressPay}
               textOpe="Pagar"
               ImageOpe={'add'}
               colorButtonOpe={styles.btnOpe}
               iconOpe={styles.iconsOpe}
              />*/}
               <ButtonOperation
               onOperation={handelPressTransfer}
               textOpe="Transferir"
               ImageOpe={'arrow'}
               colorButtonOpe={styles.btnTransf}
               iconOpe={styles.arrowLeft}
              />
               <ButtonOperation
               onOperation={handelPressReceive}
               textOpe="Recibir"
               ImageOpe={'arrow'}
               colorButtonOpe={styles.btnRecibir}
               iconOpe={styles.arrowRight}
              />
              <ButtonOperation
               onOperation={handelPressSettings}
               textOpe="Ajustes"
               ImageOpe={'nut'}
               colorButtonOpe={styles.btnNut}
               iconOpe={styles.iconsOpe}
              />
          </View>
   
         <View style={styles.historial}>
       
         
          <FlatList
          data={data}
          renderItem={({ item}) => (
            <MyOperations
            amountOpe={item.amount}
         
            user={item.description}
            fetchOpe={item.createdAt}
            amountColor={(item.operation === 'DEBIT')? styles.textMore : styles.textLess}
            sourceOpe= 'arrow'
            buttonOpe={(item.operation === 'DEBIT')? styles.earnHistorial: styles.paymentHistorial}
            arrowOpe={(item.operation === 'DEBIT')? styles.arrowRight : styles.arrowLeft}
            signOpe={(item.operation === 'DEBIT')? '':'-'}
            onPressDetail={()=> navigation.navigate('DetailsOperations',{
              dateOpe: item.createdAt,
              amountOpe:item.amount,
              accountOpe:item.accountAddress,
              descriptionOpe:item.description,
              idOpe: item.id,
              typeOpe: item.operation,
              blocked: item.blocked,
              entity:entityName
            })}
          />
          )}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={ renderHeader}
          ListEmptyComponent={
          <PlaceHolderOpe/>
          }
          refreshControl={
            <RefreshControl refreshing={isFetching} onRefresh={onRefresh} />
          }
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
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
    fontSize: 22,
     color: '#CC0000',
      marginTop: 6,
      fontFamily :'Poppins-Medium'
  },
  textMore:{
    fontSize: 22,
     color: '#00CC66',
      marginTop: 6,
     fontFamily :'Poppins-Medium'
  },
  container: {
    margin: 10,
  
  },
  arrowLeft: {
    width: 26,
    height: 26,
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-40deg" }],
    
  },
  arrowRight: {
    width: 26,
    height: 26,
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
    fontFamily:'Poppins-Light'
  },
  textPts: {
    color: "#2d2d2d",
    fontWeight: "700",
    fontSize: 22,
    fontFamily:'Poppins-Light'
  },
  ultimasOPeraciones: {
   // fontWeight: "700",
    fontSize: 16,
    marginLeft: 5,
    fontFamily:'Poppins-Bold'
  },
  textOperaciones: {
    fontWeight: "800",
    fontSize: 14,
    marginLeft: 5,
    marginTop: 3,
  },
  iconsOpe: {
    width: 10,
    height: 10,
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
    height: height * 0.70,
    marginTop:30,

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

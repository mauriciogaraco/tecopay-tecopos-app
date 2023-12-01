import {
  Text,
  View,
  StyleSheet,
  FlatList,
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
import { HomeParamList } from "../../Navigator/types";



interface ProtectedScreenProps
  extends StackScreenProps<HomeParamList, "ProtectedScreen"> {}
interface Props {
  message?: string | boolean;
}

export const ProtectedScreen = ({ navigation }: ProtectedScreenProps) => {



  const { data: data,  isLoading } = useGetCardQuery();

 

 
  if (isLoading) {
    return <DispatchDetailsSkeleton />;
  }
  /*
const userCard =data?.items.filter((card)=>
card.id === User?.id
);*/
  

  let logoEntity = require("../../../assets/images/icon.png");

  

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />

      <View style={styles.container}>
        <NavBar
          onProfile={() => {
            // navigation.dispatch(
            //   CommonActions.navigate({
            //     name: "ProfileNavigator",
            //   })
            // );
            console.log("navigate");
            //@ts-ignore
            navigation.navigate("ProfileNavigator", {
              screen: "PerfilScreen",
            });
          }}
          //@ts-ignore
          onNotifications={() => navigation.navigate("NotificationScreen")}
        />
      </View>

      <View style={{ marginVertical: 50 }}>
  
        <FlatList
          data={data?.items}
          renderItem={({ item }) => (
            <MyCard
              address={mask(item.address,"9999 9999 9999")}
              issueEntity={item.issueEntity}
              vence={moment(item.expiratedAt).format("MM/YY")}
              logo={logoEntity}
              minAmountWithoutConfirmation={
                !item.account.amount
                  ? 0
                  : item.account.amount
              }
              onPress={() =>
                navigation.navigate("CardDetailsScreen", {
                  cardId: Number(item.id),
                  accountBalance: item.account.amount,
                  entityName: item.issueEntity || "Detalles",
                  id: Number(item.id),
                  code: item.address,
                acountAdress: item.account.address,
                expiratedAt: item.expiratedAt
    
                })
              }
              color={!item.color ? "#cfc6c6" : item.color}
            />
          )}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={() => (
            <Text style={styles.misTarjetas}>Mis tarjetas</Text>
          )}
          ListEmptyComponent={
            <PlaceHolderCard
              onRequest={() => navigation.navigate("RequestCardScreen")}
            />
          }
        />
         
        {/*
       
        {/*   <MyCard
           color="#33B5D3" code={23899789039} minAmountWithoutConfirmation='3434.11'
  entity='Gelato' vence='11/25' logo={require('../assets/images/icon.png')}/> */}
        {/* <MyCard onPress={handleDetallesfPress}
            color="#E05E28" number="1234 5678 9101 1121" monto='3434.11'
             entidad='TecoPos' vence='11/25' logo={require('../assets/images/icon.png')}/>

           <MyCard onPress={handleDetallesfPress}  color="#be0f0f"
           number="1234 5678 9101 1121" monto='3434.11'
            entidad='Aceña' vence='11/25' logo={require('../assets/images/aceñaLogo.jpeg')}/>

          */}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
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
    fontWeight: "bold",
    marginHorizontal: 20,
    top: 30,
    marginBottom: 50,
    fontFamily:'Poppins-Light'
  },
});

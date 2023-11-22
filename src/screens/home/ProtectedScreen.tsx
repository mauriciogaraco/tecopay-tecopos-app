import {
  Text,
  View,
  Button,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
  ToastAndroid,
  FlatList,
} from "react-native";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

//import { RootSiblingParent } from 'react-native-root-siblings'

import { stylesRegister } from "../Auth/LoginScreen";
import { NavigationProp } from "@react-navigation/native";

import { useGetUserQuery } from "../../store/api/authApi";

import DispatchDetailsSkeleton from "../../components/atoms/skeletons/MySkeleton";
import { ErrorPage } from "../../components/containers/ErrorPage";
import { MessageError } from "../../components/containers/MessageError";
import { Avatar } from "react-native-paper";
import { useGetCardQuery } from "../../store/api/cardApi";
import { selectAllCards } from "../../store/slices/cardSlice";
import { MyCard } from "../../components/atoms/MyCard";
import { StackMenuProps } from "../../navigator/HomeNavigation";
import { PlaceHolderCard } from "../../components/atoms/PlaceHolderCard";
import { Skeleton } from "moti/skeleton";
import Toast from "react-native-toast-message";
import { useEffect } from "react";
import { formatDate } from "../../utils/utils";

type ProtectedScreenProps = {
  navigation: NavigationProp<StackMenuProps>;
};
interface Props {
  message?: string | boolean;
}

export const ProtectedScreen = (
  { navigation }: ProtectedScreenProps,
  { message }: Props
) => {
  const { data: user } = useGetUserQuery();

  //const [cards, setCards] = useState<cards[]>([]);
  // const [loading, setLoading] = useState<boolean>(true);
  //const [error, setError] = useState<string | null>(null);

  const { data: data, isError, isSuccess, isLoading } = useGetCardQuery();

  const handleProfilePress = () => {
    navigation.navigate("PerfilScreen");
  };

  const HandelRequestCards = () => {
    navigation.navigate("RequestCardScreen");
  };

  const handleNotifPress = () => {
    navigation.navigate("NotificationScreen");
  }; /*
  const handleDetallesfPress = () => {
    navigation.navigate('DetallesCardScreen');
  };
 if(isError) {
 <Text>Se jodio</Text>
 }
 */
  if (isLoading) {
    return <DispatchDetailsSkeleton />;
  }
  /*
const userCard =data?.items.filter((card)=>
card.id === User?.id
);*/
  const userCard = data?.items;

  let colorEntity = "#E05E28";
  let logoEntity = require("../../../assets/images/icon.png");

  let expirationDate = new Date();
  let formatDate: any = new Date().getDate();
  let numberFormat = 1344;

  // un for para convertir la fecha / el color / el logo

  data?.items.forEach(function (item) {
    expirationDate = new Date(item.expiratedAt);
    numberFormat.toLocaleString("en-US");
    const formatodeNumero = new Intl.NumberFormat("en-US").format(numberFormat);

    formatDate = `${expirationDate.toLocaleString("default", {
      month: "2-digit",
    })}/${expirationDate.toLocaleString("default", { year: "2-digit" })}`;

    if (item.issueEntity === " El Gelato") {
      colorEntity = "#33B5D3";
    } else if (item.issueEntity === "Grupo Aceña") {
      colorEntity = "#be0f0f";
      logoEntity = require("../../../assets/images/aceñaLogo.jpeg");
    }
  });

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />

      <View style={styles.container}>
        <Pressable style={styles.btnPerfil} onPress={handleProfilePress}>
          {/* <Image  source={require('../assets/Screenshot_2023-07-15-10-32-16-115_com.facebook.lite.jpg')}
            style={styles.perfil}  />*/}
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
        <View>
          <Pressable onPress={handleNotifPress} style={styles.btnNotif}>
            <Image
              source={require("../../../assets/icons8-bell-100.png")}
              style={{ width: 20, height: 20 }}
            />
          </Pressable>
        </View>
      </View>

      <View style={{ marginVertical: 50 }}>
        <FlatList
          data={data?.items}
          renderItem={({ item }) =>
            !item ? (
              <PlaceHolderCard
                onRequest={() => navigation.navigate("RequestCardScreen")}
              />
            ) : (
              <MyCard
                address={item.address}
                issueEntity={item.issueEntity}
                vence={formatDate}
                logo={logoEntity}
                onPress={() =>
                  navigation.navigate("DetallesCardScreen", {
                    id: item.id,
                    amount: item.minAmountWithoutConfirmation,
                  })
                }
                color={colorEntity}
              />
            )
          }
          keyExtractor={(item) => item.id}
          ListHeaderComponent={() => (
            <Text style={styles.misTarjetas}>Mis tarjetas</Text>
          )}
        />

        {/*
           ( userCard?.length === 0) ? <PlaceHolderCard onRequest={() => navigation.navigate('RequestCardScreen')}  />  :
           userCard?.map(card =>
            <MyCard key={card.id} address={card.address}  
            issueEntity={card.issueEntity}
            color= '#E05E28'
                minAmountWithoutConfirmation={card.minAmountWithoutConfirmation}
                 vence={card.expiratedAt}
                 onPress={()=> navigation.navigate('DetallesCardScreen',{
                  id:card.id,
                  amount:card.minAmountWithoutConfirmation
                 })}
                 />

            )
               */}
        {/*  <MyCard
            onPress={() =>
              navigation.navigate("DetallesCardScreen", {
                id: "2",
                amount: "5",
              })
            }
            color="#33B5D3"
            code={2356092591012533}
            minAmountWithoutConfirmation="3434.11"
            entity="Gelato"
            vence="11/25"
            logo={require("../../assets/images/icon.png")}
          />/*}
         
          {/*<View>
      {data?.items.map((card) => (
        <TouchableOpacity key={card.id} onPress={() => navigation.navigate('DetallesCardScreen',{
          id:card.id,
          amount:card.minAmountWithoutConfirmation
        })}

         style={{backgroundColor:'#E05E28', marginVertical:20}}>
          <View>
            <Text>ID: {card.id}</Text>
            <Text>Number: {card.code}</Text>
            <Text>Bank Name: {card.minAmountWithoutConfirmation}</Text>
          </View>
        </TouchableOpacity>
      ))}
      </View>*/}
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
        <View></View>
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
  },
  misTarjetas: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 20,
    top: 30,
    marginBottom: 50,
  },
});

import React from "react";
import {
  Text,
  View,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { stylesRegister } from "../../screens/Auth/LoginScreen";
//import Layout from './Layout';
import { StackScreenProps } from "@react-navigation/stack";
//import { mask } from "react-native-mask-text";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

type CardProps = {
  color?: string;
  address: string;
  onPress?: () => void;
  minAmountWithoutConfirmation?: number;
  vence?: string;
  issueEntity?: string;
  logo?: any;
};
export interface cards {
  color: string;
  address: string;
  onPress?: () => void;
  minAmountWithoutConfirmation?: number;
  vence: string;
  issueEntity: string;
  logo?: any;
  id: string;
}

export const MyCard = ({
  color,
  address,
  onPress,
  minAmountWithoutConfirmation,
  vence,
  issueEntity,
  logo,
}: CardProps) => {
  //const maskedCardNumber = mask(address, "9999 9999 9999")

  return (
    <View style={stylesCard.container}>
      <View style={stylesCard.tarjetaContainer}>
        <Pressable
          style={{
            backgroundColor: color,
            width: width * 0.9,
            height: 180,
            borderRadius: 15,
            marginBottom: 20,
          }}
          onPress={onPress}
        >
          <View style={stylesCard.logos}>
            <Text style={stylesCard.textTarjeta}>Ptos</Text>
            <Image source={logo} style={stylesCard.imagenLogo} />
          </View>
          <View style={stylesCard.montoContainer}>
            <Text style={stylesCard.textMonto}>
              {minAmountWithoutConfirmation?.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
          </View>
          <View style={stylesCard.detallesContainer}>
            <View style={stylesCard.fechaContainer}>
              <Text style={stylesCard.detallesText}>{address}</Text>
              <Text style={stylesCard.nombreEmpresa}>{issueEntity}</Text>
            </View>
            <View>
              <Text
                style={{ color: "white", fontWeight: "bold", fontSize: 14 }}
              >
                {vence}
              </Text>
            </View>
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export const stylesCard = StyleSheet.create({
  tarjetaContainer: {
    alignItems: "center",
  },
  btnTargeta1: {
    backgroundColor: "blue",
    width: width * 0.9,
    height: 180,
    borderRadius: 15,
    marginBottom: 20,
  },
  btnTargeta2: {
    backgroundColor: "#BE1522",
    width: width * 0.9,
    height: 180,
    borderRadius: 15,
    marginBottom: 20,
  },
  btnTargeta3: {
    backgroundColor: "#33B5D3",
    width: width * 0.9,
    height: 180,
    borderRadius: 15,
    marginBottom: 20,
  },
  container: {
    flexDirection: "column",
    marginTop: 10,
  },
  imagenLogo: {
    borderRadius: 100,
    width: 45,
    height: 45,
    top: 8,
  },
  logos: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 10,
  },
  textTarjeta: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  montoContainer: {
    alignItems: "flex-start",
    marginLeft: 25,
    top: 20,
  },
  textMonto: {
    color: "white",
    fontWeight: "900",
    fontSize: 30,
  },
  detallesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginHorizontal: 10,
  },
  fechaContainer: {
    marginTop: 28,
    marginLeft: 20,
  },
  detallesText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  nombreEmpresa: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});

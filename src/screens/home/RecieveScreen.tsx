import { NavigationProp } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { HomeParamList } from "../../Navigator/types";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

interface RecieveScreenProps
  extends StackScreenProps<HomeParamList, "RecieveScreen"> {}


export const RecieveScreen = ({ navigation,route }: RecieveScreenProps) => {

  const { cardId, accountBalance,entityName,adress } = route.params;

  return (
    <View>
        <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          textAlign: "center",
          marginTop: 50,
        }}
      >
        Generar Còdigo QR
      </Text>
      <View style={{ alignItems: "center", marginTop: 50 }}>
       

         <QRCode value={`${cardId}`} enableLinearGradient={false} size={250}/> 
         
      </View>
    </View>
  );
};

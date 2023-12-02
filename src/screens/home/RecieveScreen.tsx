import { NavigationProp } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { HomeParamList } from "../../Navigator/types";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

interface RecieveScreenProps
  extends StackScreenProps<HomeParamList, "RecieveScreen"> {}

export const RecieveScreen = ({ navigation, route }: RecieveScreenProps) => {
  const { cardId, accountBalance, entityName, code } = route.params;

  return (
    <View>
        <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <Text
        style={{
          fontSize: 26,
          
          textAlign: "center",
          marginTop: 50,
          fontFamily:'Poppins-Medium'
        }}
      >
        Generar código QR
      </Text>
      <View style={{ alignItems: "center", marginTop: 50 }}>
        <QRCode value={`${code}`} enableLinearGradient={false} size={250} />
      </View>
    </View>
  );
};

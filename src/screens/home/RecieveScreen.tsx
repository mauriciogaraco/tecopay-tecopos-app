import { NavigationProp } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { HomeParamList } from "../../Navigator/types";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import Lottie from "lottie-react-native";
import scanIndicator from "../../../assets/lotties/scan-indicator.json";

interface RecieveScreenProps
  extends StackScreenProps<HomeParamList, "RecieveScreen"> {}

export const RecieveScreen = ({ navigation, route }: RecieveScreenProps) => {
  const { cardId, accountBalance, entityName, code } = route.params;

  const logo = require("../../../assets/logo-tecopay.png");

  return (
    <View style={{ flex: 1 }}>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={styles.container}>
        <Text
          style={{
            fontSize: 26,
            textAlign: "center",
            marginTop: 50,
            fontFamily: "Poppins-Medium",
          }}
        >
          Generar código QR
        </Text>
        <Lottie
          source={scanIndicator}
          autoPlay
          loop
          // progress={1}
          style={{
            width: 350,
            height: 350,
            zIndex: 1000,
            // backgroundColor: "pink",
          }}
        />
        <View style={{ alignItems: "center", marginTop: "-78%" }}>
          <QRCode
            value={`${code}`}
            enableLinearGradient={false}
            size={210}
            logo={logo}
            logoSize={50}
            logoBackgroundColor="#ffffff"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    alignContent: "center",
  },
});

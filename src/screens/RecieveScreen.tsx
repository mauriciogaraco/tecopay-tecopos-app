import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, Image } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { StackMenuProps } from "../navigator/HomeNavigation";

import Svg, { G, Path } from "react-native-svg";
import { Arrow } from "../theme/icons";

type RecieveScreenProps = {
  navigation: NavigationProp<StackMenuProps>;
};

export const RecieveScreen = ({ navigation }: RecieveScreenProps) => {
  return (
    <View>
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
        {/* icon svg */}
        <Arrow height={50} width={50} />

        {/* <QRCode value={"http://www.google.com"} enableLinearGradient={false} /> */}
      </View>
    </View>
  );
};

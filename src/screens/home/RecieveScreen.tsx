import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, Image } from "react-native";
import QRCode from "react-native-qrcode-svg";
<<<<<<< HEAD:src/screens/home/RecieveScreen.tsx
import { StackMenuProps } from "../../Navigator/HomeNavigation";
=======
>>>>>>> 3d4a3ac7ce439fc2e390529ea0bc5b7ad24cf715:src/screens/RecieveScreen.tsx

import Svg, { G, Path } from "react-native-svg";

type RecieveScreenProps = {
  navigation: any;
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
        {/* <Arrow height={50} width={50} /> */}

        {/* <QRCode value={"http://www.google.com"} enableLinearGradient={false} /> */}
      </View>
    </View>
  );
};

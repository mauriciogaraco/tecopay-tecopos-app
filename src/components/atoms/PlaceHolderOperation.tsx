import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Button } from "react-native-paper";

type PlaceHolderProps = {
  onRequest: () => void;
};

export const PlaceHolderOperation = ({ onRequest }: PlaceHolderProps) => {
  return (
    <View>
      <View>
        <Text style={styles.text}>No se han realizado Operaciones </Text>
        <Image
          source={require("../../../assets/20945314.jpg")}
          style={{ width: "100%", height: 220, marginTop: 30 }}
        />
      </View>
      <View style={{ marginHorizontal: 15, marginVertical: 150 }}>
        <Button
          icon="plus"
          style={{ backgroundColor: "#023E88", width: "100%" }}
          onPress={onRequest}
        >
          <Text style={{ color: "white" }}>Solicitar tarjetas</Text>
        </Button>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  text: {
    fontWeight: "500",
    textAlign: "center",
    fontSize: 18,
    marginHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
});

import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { Button } from "react-native-paper";

type PlaceHolderProps = {
  onRequest: () => void;
};

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const PlaceHolderCard = ({ onRequest }: PlaceHolderProps) => {
  return (
    <View>
      <View>
        <Text style={styles.text}>No hay tarjetas asociadas </Text>
        <Image
          source={require("../../../assets/20945314.jpg")}
          style={{ width: width, height:width * 0.7, marginTop: 30 }}
        />
      </View>
      <View style={{ marginHorizontal: 15, marginTop: width * 0.26 }}>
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
    fontSize: 24,
    marginHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
});

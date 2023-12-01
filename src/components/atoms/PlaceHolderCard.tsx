import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, Image, Dimensions, Pressable } from "react-native";
import { Button } from "react-native-paper";

import Card from '../../../assets/Credit card.svg'
import { Fontisto } from "@expo/vector-icons";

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
      
        <Card  width={width} height={width } />
      </View>
      <View style={{ marginHorizontal: 15, marginTop:20 }}>
        <Button
          icon="plus" textColor="white"
          style={{ backgroundColor: "#023E88", width: "100%" }}
          onPress={onRequest}
        >
          <Text style={{ color: "white", fontFamily:'Poppins-Medium' }}>Solicitar tarjetas</Text>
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
    fontFamily:'Poppins-Medium'
  },

  
});

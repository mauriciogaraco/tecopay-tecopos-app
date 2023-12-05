import { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, Image, Dimensions, Pressable } from "react-native";
import { Button } from "react-native-paper";

//import Card from '../../../assets/Credit card.svg'
import { Fontisto } from "@expo/vector-icons";

import Lottie from "lottie-react-native";
import Card from "../../../assets/lotties/Animation - Card.json";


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
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Lottie
        source={Card}
        autoPlay
        loop
        style={{ width: 500, height: 450 }}
      />
    </View>
      </View>
      <View style={{ marginHorizontal: 15,  }}>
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

    textAlign: "center",
    fontSize: 24,
    marginHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
    fontFamily:'Poppins-Medium'
  },

  
});

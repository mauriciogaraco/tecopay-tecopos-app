import React from "react";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { selectCurrentAuth } from "../store/slices/sessionSlice";

import { selectRegisterAuth } from "../store/slices/registerSlice";
import { HomeNavigation } from "./HomeNavigation";
import { AuthNavigator } from "./AuthNavigator";



export default function MainNavigatior() {
  const auth = useSelector(selectCurrentAuth);
  //const registerAuth = useSelector(selectRegisterAuth)
  return (
    <NavigationContainer>
      {!auth ? <AuthNavigator /> : <HomeNavigation />}
    </NavigationContainer>
  );
}

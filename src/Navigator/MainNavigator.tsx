import React, { useContext, useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { selectCurrentAuth } from "../store/slices/sessionSlice";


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
};

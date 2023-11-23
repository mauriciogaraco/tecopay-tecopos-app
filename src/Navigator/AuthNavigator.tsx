import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen } from "../screens/Auth/LoginScreen";
import { RegisterScreen } from "../screens/Auth/RegisterScreen";
import { ProtectedScreen } from "../screens/home/ProtectedScreen";
import { useAppSelector } from "../store/hooks";
import { useSelector } from "react-redux";
import { selectCurrentAuth } from "../store/slices/sessionSlice";
import { RootState } from "../store/root";
import { AuthenticationParamList } from "./types";

const AuthenticationStack = createStackNavigator<AuthenticationParamList>();
//const auth = useSelector(selectCurrentAuth);
//const {isAuth} = useSelector((state:any)=> state.session)
export const AuthNavigator = () => {
  return (
    <AuthenticationStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: "white" },
      }}
    >
      {}
      <AuthenticationStack.Screen name="LoginScreen" component={LoginScreen} />
      <AuthenticationStack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
      />
    </AuthenticationStack.Navigator>
  );
};

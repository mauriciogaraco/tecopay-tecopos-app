import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen } from "../screens/Auth/LoginScreen";
import { RegisterScreen } from "../screens/Auth/RegisterScreen";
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
      <AuthenticationStack.Screen name="LoginScreen" component={LoginScreen} />
      <AuthenticationStack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
      />
    </AuthenticationStack.Navigator>
  );
};

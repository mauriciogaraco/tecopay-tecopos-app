import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { AppParamList } from "./types";
import { HomeNavigator } from "./HomeNavigator";
import { NotificationScreen } from "../screens/NotificationScreen";
import AppBar from "../components/containers/AppBar";

const AppStack = createStackNavigator<AppParamList>();

export const AppNavigator = () => {
  return (
    <AppStack.Navigator
      initialRouteName="HomeNavigator"
      screenOptions={{ headerShown: false }}
    >
      <AppStack.Screen name="HomeNavigator" component={HomeNavigator} />
      <AppStack.Screen name="ProfileNavigator" component={HomeNavigator} />
      <AppStack.Screen
        name="NotificationScreen"
        options={{
          headerShown: true,
          header: ({ navigation, route, options, back }) => {
            return (
              <AppBar
                title={"Notificaciones"}
                back={back}
                navigation={navigation}
              />
            );
          },
        }}
        component={NotificationScreen}
      />
    </AppStack.Navigator>
  );
};

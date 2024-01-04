import React, { useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { HomeNavigator } from "./HomeNavigator";
import AppBar from "../components/containers/AppBar";
import { NotificationScreen } from "../screens/notification/NotificationScreen";
import { AppParamList } from "./types";
import { ProfileNavigator } from "./ProfileNavigator";
import { LoadingPage } from "../components/containers/LoadingPage";

import crashlytics from "@react-native-firebase/crashlytics";
import { useLazyLoadInitialDataQuery } from "../store/api/authApi";
import { TabsNavigator } from "./TabsNavigator";
import { MyCardsNavigator } from "./MyCardsNavigator";


const AppStack = createStackNavigator<AppParamList>();


export const AppNavigator = () => {
  const [loadData, { isLoading, isFetching }] = useLazyLoadInitialDataQuery();

  const init = async () => {
    await loadData()
      .unwrap()
      .catch((error: any) => {
        crashlytics().log("Something failed while loading initial data");
        crashlytics().recordError(error);
      });
  };

  useEffect(() => {
    init();
  }, []);

  if (isLoading || isFetching) {
    return <LoadingPage title="" />;
  }
  return (
    <> 
    
    <AppStack.Navigator
      initialRouteName="TabsNavigator"
      screenOptions={{ headerShown: false}}
    >
      <AppStack.Screen name="TabsNavigator" component={TabsNavigator} />
      <AppStack.Screen name="HomeNavigator" component={HomeNavigator} />
      <AppStack.Screen name="ProfileNavigator" component={ProfileNavigator} />
      <AppStack.Screen name="MyCardsNavigator" component={MyCardsNavigator} />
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
    </>
  );
};

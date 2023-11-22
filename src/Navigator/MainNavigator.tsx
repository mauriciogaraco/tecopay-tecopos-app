import React, { useContext, useEffect, useRef, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { selectCurrentAuth } from "../store/slices/sessionSlice";
import { useNavigationContainerRef } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

//Firebase
// import analytics from "@react-native-firebase/analytics";
// import messaging, {
//   FirebaseMessagingTypes,
// } from "@react-native-firebase/messaging";
// import crashlytics from "@react-native-firebase/crashlytics";

import { LoadingPage } from "../components/containers/LoadingPage";
import { useAppSelector } from "../store/hooks";
import { AppParamList, MainParamList } from "./types";
import { ThemeContext } from "../Context/theme/ThemeContext";
import { Modal, View } from "react-native";
import { AppNavigator } from "./AppNavigator";
import { AuthNavigator } from "./AuthNavigator";

const MainStack = createStackNavigator<MainParamList>();

export const MainNavigator = () => {
  //Firebase Analytics
  const navigationRef = useNavigationContainerRef<AppParamList | any>();
  const routeNameRef = useRef<any>();
  const [isReady, setIsReady] = useState<boolean>(false);

  //Read from redux isLogged
  const isAuth = useSelector(selectCurrentAuth);

  //Managing Messages
  // const checkData = (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
  //   //Code to action when message is received
  // };

  // useEffect(() => {
  //   if (isReady) {
  //     try {
  //       //From background
  //       messaging().onNotificationOpenedApp((remoteMessage) => {
  //         checkData(remoteMessage);
  //       });

  //       // Check whether an initial notification is available
  //       messaging()
  //         .getInitialNotification()
  //         .then((remoteMessage) => {
  //           if (remoteMessage) {
  //             checkData(remoteMessage);
  //           }
  //         });
  //     } catch (error: any) {
  //       //Firebase Crashlytic Log
  //       // crashlytics().log("Error while delivery a notification");
  //       // crashlytics().recordError(error);
  //     }
  //   }
  // }, [isReady]);

  const { theme } = useContext(ThemeContext);

  return (
    <>
      {!isReady && (
        <View style={{ flex: 1 }}>
          <Modal
            style={{
              backgroundColor: theme.colors.background,
            }}
          >
            <LoadingPage title="" />
          </Modal>
        </View>
      )}
      <NavigationContainer
        //theme={theme}
        ref={navigationRef}
        onReady={() => {
          setIsReady(true);
          routeNameRef.current = navigationRef.getCurrentRoute()!.name;
        }}
        onStateChange={async () => {
          const previousRouteName = routeNameRef.current;
          const currentRouteName = navigationRef.getCurrentRoute()!.name;

          if (previousRouteName !== currentRouteName) {
            // await analytics().logScreenView({
            //   screen_name: currentRouteName,
            //   screen_class: currentRouteName,
            // });
          }

          // Save the current route name for later comparison
          routeNameRef.current = currentRouteName;
        }}
      >
        <MainStack.Navigator>
          {isAuth ? (
            <MainStack.Screen
              name="AppNavigator"
              options={{
                headerShown: false,
              }}
              component={AppNavigator}
            />
          ) : (
            <MainStack.Screen
              name="AuthenticationNavigator"
              options={{
                headerShown: false,
              }}
              component={AuthNavigator}
            />
          )}
        </MainStack.Navigator>
      </NavigationContainer>
      {/* <StatusBar
        style="dark"
        backgroundColor="#FFFFFF"
        animated={true}
        translucent={false}
      /> */}
    </>
  );
};

import { createStackNavigator } from "@react-navigation/stack";
import { HomeParamList } from "./types";
import AppBar from "../components/containers/AppBar";
import { ProtectedScreen } from "../screens/ProtectedScreen";
import { DetallesCardScreen } from "../screens/DetallesCardScreen";
import { Appbar } from "react-native-paper";
import { PayScreen } from "../screens/PayScreen";
import { TransferScreen } from "../screens/TransferScree";
import { RecieveScreen } from "../screens/RecieveScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { RequestCardScreen } from "../screens/RequestCardScreen";

const HomeStack = createStackNavigator<HomeParamList>();

export const HomeNavigator = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: true,
        cardStyle: { backgroundColor: "#FFFFFF" },
        header: ({ navigation, route, options, back }) => {
          return (
            <AppBar
              title={options.title || ""}
              back={back}
              navigation={navigation}
            />
          );
        },
      }}
    >
      <HomeStack.Screen
        name="ProtectedScreen"
        component={ProtectedScreen}
        options={({ route, navigation }) => ({
          headerShown: false,
        })}
      />
      <HomeStack.Screen
        name="CardDetailsScreen"
        component={DetallesCardScreen}
        options={({ route, navigation }) => ({
          title: route.params.entityName,
        })}
      />

      <HomeStack.Screen
        name="PayScreen"
        component={PayScreen}
        options={{ title: "Pagar" }}
      />
      <HomeStack.Screen
        name="TransferScreen"
        component={TransferScreen}
        options={{ title: "Transferir" }}
      />
      <HomeStack.Screen
        name="RecieveScreen"
        component={RecieveScreen}
        options={{ title: "Recibir" }}
      />
      <HomeStack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{ title: "Ajustes" }}
      />

      <HomeStack.Screen
        name="RequestCardScreen"
        component={RequestCardScreen}
        options={{ title: "Solicitar tarjeta" }}
      />
    </HomeStack.Navigator>
  );
};

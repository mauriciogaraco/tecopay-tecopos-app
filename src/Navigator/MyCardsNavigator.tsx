import { createStackNavigator } from "@react-navigation/stack";
import { CardsParamsist, HomeParamList } from "./types";
import AppBar from "../components/containers/AppBar";
import { ProtectedScreen } from "../screens/home/ProtectedScreen";
import { DetallesCardScreen } from "../screens/home/DetallesCardScreen";
import { PayScreen } from "../screens/home/PayScreen";
import { TransferScreen } from "../screens/home/TransferScree";
import { RecieveScreen } from "../screens/home/RecieveScreen";
import { SettingsScreen } from "../screens/home/SettingsScreen";
import { RequestCardScreen } from "../screens/home/RequestCardScreen";

import { FormToTransferScreen } from "../screens/home/FormToTransferScreen";
import ScannerScreen from "../screens/home/scaner/ScannerScreen";
import { DetailsOperations } from "../screens/home/DetailsOperations";
import ScanToPay from "../screens/home/scaner/ScanToPay";
import { FormToPayScreen } from "../screens/home/FormToPayScreen";
import { MyCardsScreen } from "../screens/Cards/MyCardsScreen";
import { RequestAccountScreen } from "../screens/Cards/RequestAccountScreen";
import { SuccessRequestAccount } from "../screens/Cards/SuccessRequestAccount";

const HomeStack = createStackNavigator<CardsParamsist>();

export const MyCardsNavigator = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleStyle:{fontFamily:'Poppins-Medium'},
        cardStyle: { backgroundColor: "#ffffff" },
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
        name="MyCardsScreen"
        component={MyCardsScreen}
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
        name="DetailsOperations"
        component={DetailsOperations}
        options={{ title: "Detalles de la Operación" }}
      />
      <HomeStack.Screen
        name="PayScreen"
        component={PayScreen}
        options={{ title: "Pagar" }}
      />
     
       <HomeStack.Screen
        name="FormToPayScreen"
        component={FormToPayScreen}
        options={{ title: "Pagar en la terminal" }}
      />
      <HomeStack.Screen
        name="TransferScreen"
        component={TransferScreen}
        options={{ title: "Transferir" }}
      />
      <HomeStack.Screen
        name="ScannerScreen"
        component={ScannerScreen}
        options={{ title: "Escanear código Qr" }}
      />
           <HomeStack.Screen
        name="ScanToPay"
        component={ScanToPay}
        options={{ title: "Escanear código Qr" }}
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
        options={({ route, navigation }) => ({
            headerShown: false,
          })}
      />
       <HomeStack.Screen
        name="SuccessRequestAccount"
        component={SuccessRequestAccount}
        options={({ route, navigation }) => ({
            headerShown: false,
          })}
      />
      <HomeStack.Screen
        name="RequestAccountScreen"
        component={RequestAccountScreen}
        options={({ route, navigation }) => ({
            headerShown: false,
          })}
      />
       <HomeStack.Screen
        name="FormToTransferScreen"
        component={FormToTransferScreen}
        options={{ title: "Transferir Saldo" }}
      />
    </HomeStack.Navigator>
  );
};

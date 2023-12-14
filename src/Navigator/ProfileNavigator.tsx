import { createStackNavigator } from "@react-navigation/stack";
import { PerfilScreen } from "../screens/profile/PerfilScreen";
import { ProfileParamList } from "./types";
import AppBar from "../components/containers/AppBar";

const Stack = createStackNavigator<ProfileParamList>();

export const ProfileNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        cardStyle: { backgroundColor: "white", },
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
      <Stack.Screen
        name="PerfilScreen"
        component={PerfilScreen}
        options={{ title: "Perfil", headerShown: true }}
       
      />
    </Stack.Navigator>
  );
};

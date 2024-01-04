import { createStackNavigator } from "@react-navigation/stack";
import { PerfilScreen } from "../screens/profile/PerfilScreen";
import { ProfileParamList } from "./types";
import AppBar from "../components/containers/AppBar";
import { SetProfileScreen } from "../screens/profile/SetProfileScreen";

const Stack = createStackNavigator<ProfileParamList>();

export const ProfileNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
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
        options={{ title: "Perfil" }}
       
      />
       <Stack.Screen
        name="SetProfileScreen"
        component={SetProfileScreen}
        options={{ title: "Perfil" }}
       
      />
    </Stack.Navigator>
  );
};

import { createStackNavigator } from "@react-navigation/stack";
import { PerfilScreen } from "../screens/profile/PerfilScreen";

export type StackMenuProps = {

    PerfilScreen:undefined,
  
  } 
  
  const Stack = createStackNavigator<StackMenuProps>();
  
  
  export const HomeNavigation = () => {
    return (
      <Stack.Navigator screenOptions={{
          headerShown:true, 
          cardStyle: {backgroundColor:'white' }
          }}>
          
          <Stack.Screen name='PerfilScreen' component={PerfilScreen} options={{ title: 'Perfil', headerShown:false }} />
          
          
       
          
      </Stack.Navigator>
    )
  }
  
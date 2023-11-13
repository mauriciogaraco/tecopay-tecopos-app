import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NotificationScreen } from '../screens/NotificationScreen';
import { ProtectedScreen } from '../screens/ProtectedScreen';
import { PerfilScreen } from '../screens/PerfilScreen';
import { DetallesCardScreen } from '../screens/DetallesCardScreen';
import { MyCard } from '../components/utils/MyCard';
import { PayScreen } from '../screens/PayScreen';
import { TransferScreen } from '../screens/TransferScree';
import { SettingsScreen } from '../screens/SettingsScreen';
import { RecieveScreen } from '../screens/RecieveScreen';

export type StackMenuProps = {
  ProtectedScreen:undefined,
  NotificationScreen:undefined,
  PerfilScreen:undefined,

  DetallesCardScreen: {id?: string, amount:string},

  PayScreen:undefined,
  TransferScreen:undefined,
  RecieveScreen:undefined,
  SettingsScreen:undefined
  
} 

const Stack = createStackNavigator<StackMenuProps>();


export const HomeNavigation = () => {
  return (
    <Stack.Navigator screenOptions={{
        headerShown:true, 
        cardStyle: {backgroundColor:'white' }
        }}>
        <Stack.Screen name='ProtectedScreen' component={ProtectedScreen}  options={{ title: 'Overview', headerShown:false }}  />
        <Stack.Screen name='NotificationScreen' component={NotificationScreen} options={{ title: 'Notificaciones' }} />
        <Stack.Screen name='PerfilScreen' component={PerfilScreen} options={{ title: 'Perfil', headerShown:false }} />
        <Stack.Screen name='DetallesCardScreen' component={DetallesCardScreen} options={{ title: 'Detalles' }} />
        <Stack.Screen name='PayScreen' component={PayScreen} options={{ title: 'Pagar' }} />
        <Stack.Screen name='TransferScreen' component={TransferScreen} options={{ title: 'Transferir' }} />
        <Stack.Screen name='RecieveScreen' component={RecieveScreen} options={{ title: 'Recibir' }} />
        <Stack.Screen name='SettingsScreen' component={SettingsScreen} options={{ title: 'Ajustes' }} />
        
    </Stack.Navigator>
  )
}

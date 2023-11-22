import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NotificationScreen } from '../screens/notification/NotificationScreen';
import { ProtectedScreen } from '../screens/home/ProtectedScreen';
import { PerfilScreen } from '../screens/profile/PerfilScreen';
import { DetallesCardScreen } from '../screens/home/DetallesCardScreen';

import { PayScreen } from '../screens/home/PayScreen';
import { TransferScreen } from '../screens/home/TransferScree';
import { SettingsScreen } from '../screens/home/SettingsScreen';
import { RecieveScreen } from '../screens/home/RecieveScreen';

import { RequestCardScreen } from '../screens/home/RequestCardScreen';
import { FormToTransferScreen } from '../components/containers/qrcode/FormToTransferScreen';

export type StackMenuProps = {
  ProtectedScreen:undefined,
  NotificationScreen:undefined,
  PerfilScreen:undefined,
  RequestCardScreen:undefined,
  DetallesCardScreen: {id?: string, amount:number},

  PayScreen:undefined,
  TransferScreen:undefined,
  RecieveScreen:undefined,
  SettingsScreen:undefined
  FormToTransferScreen:undefined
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
        
        <Stack.Screen name='RequestCardScreen' component={RequestCardScreen}
        
         options={{ title: '        Solicitar tarjeta'}} />

   <Stack.Screen name='FormToTransferScreen' component={FormToTransferScreen}
        
        options={{ title: 'Form to Transfer'}} />
        
    </Stack.Navigator>
  )
}

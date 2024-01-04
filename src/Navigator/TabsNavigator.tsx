import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { ProtectedScreen } from '../screens/home/ProtectedScreen';
import { ProfileNavigator } from './ProfileNavigator';
import { HomeNavigator } from './HomeNavigator';
import { Ionicons } from '@expo/vector-icons';
import { MyCardsNavigator } from './MyCardsNavigator';
//import Ionicons from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export const TabsNavigator = () => {
  return (
    <Tab.Navigator    initialRouteName="TabsNavigator"
    //screenOptions={{ headerShown: false}}
    screenOptions={({ route }) => ({
        tabBarLabelStyle:{
        fontSize:13,
        fontFamily:'Poppins-Medium'
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused
              ? 'ios-information-circle'
              : 'ios-information-circle-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'ios-list' : 'ios-list-outline';
          }

          // You can return any component that you like here!
          return <Ionicons name={'home-outline'} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#03045E',
        tabBarInactiveTintColor: '#c0b4b4',
        headerShown: false
      })}
    >
      <Tab.Screen name="Inicio" component={HomeNavigator} />
      <Tab.Screen name="Mis tarjetas" component={MyCardsNavigator}
       options={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

     
          return <Ionicons name={'card-outline'} size={size} color={color} />;
        },
      
        headerShown: false
      })}
      />
      <Tab.Screen name="Perfil" component={ProfileNavigator}
       options={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

     
          return <Ionicons name={'person-outline'} size={size} color={color} />;
        },
      
        headerShown: false
      })}
      />
    </Tab.Navigator>
  );
}
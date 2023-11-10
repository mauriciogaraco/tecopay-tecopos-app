import React from 'react'
import {View} from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { Navigator } from './src/Navigator/Navigator';
import { HomeNavigation } from './src/Navigator/HomeNavigation';
import { useSelector } from 'react-redux';
import { selectCurrentAuth } from './src/store/slices/sessionSlice';

import { selectRegisterAuth } from './src/store/slices/registerSlice';

export default function MainNavigatior() {
  const auth = useSelector(selectCurrentAuth);
  //const registerAuth = useSelector(selectRegisterAuth)
  return (
    <NavigationContainer>
      
        {
          (!auth ) ?
  <Navigator/>:
     <HomeNavigation/>
        }
      
    </NavigationContainer>
  )
}

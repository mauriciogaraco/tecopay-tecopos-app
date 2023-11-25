import { StackScreenProps } from '@react-navigation/stack'
import React from 'react'
import {View , Text, Pressable} from 'react-native'
import { Button } from 'react-native-paper'
import { HomeParamList } from '../../Navigator/types'

interface TransferScreenProps
  extends StackScreenProps<HomeParamList, "TransferScreen"> {}

export const TransferScreen = ({navigation, route}:TransferScreenProps) => {

  const { cardId, entityName } = route.params;
  
   
  

  return (
   <View>
     <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Leer Còdigo QR</Text>
     <View style={{marginTop:50}}>
      <Button icon='camera' style={{backgroundColor:'#023E88'}} onPress={()=> navigation.navigate('ScannerScreen',{senderCardId:cardId})}>
        <Text style={{color:'white'}}>Activar Càmara</Text>
      </Button>
     </View>
   </View>
  )
}

/*

*/ 
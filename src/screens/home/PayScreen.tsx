import React from 'react'
import {View , Text} from 'react-native'
import { Button } from 'react-native-paper'
export const PayScreen = () => {
  return (
    <View>
    <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Leer NFC</Text>
    <View style={{marginTop:50}}>
     <Button icon='folder' style={{backgroundColor:'#023E88'}}>
       <Text style={{color:'white'}}>Pagar</Text>
     </Button>
    </View>
  </View>
  )
}

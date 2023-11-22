import React from 'react'
import {View , Text, Pressable} from 'react-native'
import { Button } from 'react-native-paper'
import { styles } from '../../../App'
export const TransferScreen = () => {
  return (
   <View>
     <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Leer Còdigo QR</Text>
     <View style={{marginTop:50}}>
      <Button icon='camera' style={{backgroundColor:'#023E88'}}>
        <Text style={{color:'white'}}>Activar Càmara</Text>
      </Button>
     </View>
   </View>
  )
}

import React from 'react'
import {View , Text} from 'react-native'
import { Button } from 'react-native-paper'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
export const PayScreen = () => {
  return (
    <View>
         <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
    <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Leer NFC</Text>
    <View style={{marginTop:50}}>
     <Button icon='folder' style={{backgroundColor:'#023E88', marginHorizontal:20}}>
       <Text style={{color:'white'}}>Pagar</Text>
     </Button>
    </View>
  </View>
  )
}

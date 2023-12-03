import { StackScreenProps } from '@react-navigation/stack'
import React from 'react'
import {View , Text, Pressable,Image , Dimensions,StyleSheet} from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { HomeParamList } from '../../Navigator/types'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
import { Fontisto } from '@expo/vector-icons'

import ScannerSvg from '../../../assets/scanerCode.svg'

interface TransferScreenProps
  extends StackScreenProps<HomeParamList, "TransferScreen"> {}
  const width = Dimensions.get("window").width;
  const height = Dimensions.get("window").height;
export const TransferScreen = ({navigation, route}:TransferScreenProps) => {

  const { cardId, entityName, code } = route.params;
  
  return (
   <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
     <Text style={{fontSize:26,  textAlign:'center',marginTop:'10%',fontFamily:'Poppins-Medium'}}>Escanear el código QR</Text>
  
      <ScannerSvg width={width } height={width}  fill={'blue'} style={{marginTop:'10%', marginVertical:10}}/>
     <View style={{marginTop: width * 0.12}}>
      <Pressable  
                 
              
       style={styles.btnLogIn} 
       onPress={()=> navigation.navigate('ScannerScreen',{source:code})}>
        <Text style={{color:'white', textAlign:'center',fontSize:16 }}> 
                    
                      <Fontisto name="qrcode" size={16} color="#ffffff" />{'  '}Toca para escanear</Text>
      </Pressable>
     </View>
   </View>
  )
}
const styles = StyleSheet.create({
  btnLogIn: {
    
    width: width *0.8,
    // height: 50,
    backgroundColor:"#023E88",
    marginHorizontal:40,
    paddingVertical:10,
    borderRadius:30

  },
})

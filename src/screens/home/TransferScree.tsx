import { StackScreenProps } from '@react-navigation/stack'
import React from 'react'
import {View , Text, Pressable,Image , Dimensions} from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { HomeParamList } from '../../Navigator/types'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
import { Fontisto } from '@expo/vector-icons'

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
     <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Escanear el código QR</Text>
     <Image source={require('../../../assets/4133449.jpg')}
       style={{width: width ,
       
         height:width /2, marginVertical:10, marginTop:50,
        }}
       />
     <View style={{marginTop: width * 0.6}}>
      <Pressable  
                 
              
       style={{backgroundColor:'#023E88', marginHorizontal:20}} 
       onPress={()=> navigation.navigate('ScannerScreen',{senderCardId:code})}>
        <Text style={{color:'white'}}> <TextInput.Icon
                    icon={() => (
                      <Fontisto name="camera" size={22} color="#ffffff" />
                    )}
                    color={(isTextInputFocused) => "#ffffff"}
                  />Activar Cámara</Text>
      </Pressable>
     </View>
   </View>
  )
}

/*

*/ 
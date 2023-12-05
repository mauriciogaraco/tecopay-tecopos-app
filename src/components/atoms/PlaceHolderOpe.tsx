import React from 'react'
import { View ,Text,Image, Dimensions} from 'react-native'
import NoOpeation from '../../../assets/no-operation.svg'

import Lottie from "lottie-react-native";
import opeAnimation from "../../../assets/lotties/Animation - PlaceHolderOperations.json";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const PlaceHolderOpe = () => {
  return (
          
    <View style={{marginTop:'5%'}}>
    <Text style={{justifyContent:'center',textAlign:'center', marginTop:40, fontSize:18,fontWeight:'600',fontFamily:'Poppins-Light'}}>No hay operaciones para mostrar</Text>
  
    
   <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Lottie
        source={opeAnimation}
        autoPlay
        loop
        style={{ width: 400, height: 400 }}
      />
    </View>
    
    </View> 
  )
}

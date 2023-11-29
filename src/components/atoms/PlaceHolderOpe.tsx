import React from 'react'
import { View ,Text,Image, Dimensions} from 'react-native'

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const PlaceHolderOpe = () => {
  return (
          
    <View style={{marginTop:'10%'}}>
    <Text style={{justifyContent:'center',textAlign:'center', marginTop:40, fontSize:16,fontWeight:'600'}}>No hay operaciones para mostrar</Text>
   <View style={{justifyContent:'center',alignItems:'center',marginVertical:'10%'}}>
    <Image source={require('../../../assets/no-hay-operaciones.jpg')} style={{width:width , height:height * 0.3}}/>
    </View>
    </View> 
  )
}

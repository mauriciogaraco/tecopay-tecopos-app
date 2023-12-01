import React from 'react'
import { View ,Text,Image, Dimensions} from 'react-native'
import NoOpeation from '../../../assets/no-operation.svg'

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const PlaceHolderOpe = () => {
  return (
          
    <View style={{marginTop:'10%'}}>
    <Text style={{justifyContent:'center',textAlign:'center', marginTop:40, fontSize:18,fontWeight:'600',fontFamily:'Poppins-Light'}}>No hay operaciones para mostrar</Text>
   <View style={{justifyContent:'center',alignItems:'center',marginVertical:'10%'}}>
    
    <NoOpeation width={width} height={height* 0.3}/>
    </View>
    </View> 
  )
}

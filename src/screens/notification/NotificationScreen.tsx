import React ,{useState} from 'react'

import { View, TouchableOpacity, Text, KeyboardAvoidingView, Platform, 
  ScrollView, Button, StyleSheet, Image, TextInput, Dimensions} from 'react-native'

import { StackScreenProps } from '@react-navigation/stack';

import { palette } from '../../theme/colors';
//import TextInputController from '../components/atoms/formControls/TextInputController';
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar';


interface Props extends StackScreenProps<any,any>{

}

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

export const NotificationScreen = ( {navigation}: Props) => {
  
 
        
  return (
<View>
  
    <ScrollView
      style={styles.scrollViewContainer}
      showsVerticalScrollIndicator={false}
    >

     <View style={{marginTop:50, alignItems:'center'}}>
         <View style={styles.historial}>
         <Text  style={{marginTop:10, fontSize:20, fontWeight:'600', textAlign:'center'}}>Necesita actualizacion</Text>
         </View>
         <View style={styles.historial}>
         <Text  style={{marginTop:10, fontSize:20, fontWeight:'600',textAlign:'center' }}>Necesita actualizacion</Text>
         </View>
         <View style={styles.historial}>
         <Text  style={{marginTop:10, fontSize:20, fontWeight:'600',textAlign:'center'}}>Transferencia Realizada Correctamente</Text>
         </View>
         
      </View>   
      
    </ScrollView>
    </View>

  )
}

 export const styles = StyleSheet.create({
  scrollViewContainer: {
    backgroundColor: "#fff",
  },
  historial:{
    width:'96%',
    height: 60,
    
    borderBottomWidth:2,
    borderColor:'#969696',
    justifyContent:'center',
    marginHorizontal:4
  },
});



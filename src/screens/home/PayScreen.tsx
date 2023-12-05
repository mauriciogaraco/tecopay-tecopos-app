import React, { useEffect, useState } from 'react'
import {View , Text, SafeAreaView, TouchableOpacity, StyleSheet, ToastAndroid} from 'react-native'
import { Button } from 'react-native-paper'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'

//import HCE, { HCESession, NFCTagType4, NFCTagType4NDEFContentType } from 'react-native-hce';

import { NavigationProp } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { Fontisto } from '@expo/vector-icons';


type PayScreenProps = {
  navigation: NavigationProp<any, any>;
};

export const PayScreen = ( {navigation}:PayScreenProps) => {
 /* useEffect(() => {
    const emulateHCE = async () => {
      try {
        await HCE.activate();

        const data = {
          name: "John Doe",
          email: "john.doe@example.com",
          phone: "+1 (555) 123-4567",
          address: "123 Main St, Anytown USA",
        };
        const jsonData = JSON.stringify(data);

        await HCE.sendData(jsonData);

        Toast.show({
          type: 'success',
          text1: 'Emulación completada',
          text2: 'Los datos se han emitido correctamente',
        });
      } catch (error) {
        console.log(error);
        Toast.show({
          type: 'error',
          text1: 'Error en la emulación',
          text2: 'No se han podido emitir los datos',
        });
      } finally {
        await HCE.deactivate();
      }
    };

    emulateHCE();
  }, []);

 



/*
  const readTag = async () => {
    
    try {
      await NfcManager.registerTagEvent();
      Toast.show({
        type: "success",
        text1: "Èxito",
        text2: ` Pago realizado correctamente`,
      });
      navigation.navigate("ProtectedScreen");
    }
    catch(error) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: `${error}`,
      });
    }
    }*/
   
  

  
  return (


 <View>
         <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      
    <Text style={{fontSize:22, textAlign:'center',marginTop:50, fontFamily:'Poppins-Medium'}}>Activa el NFC en el dispositivo</Text>
    <View style={{marginTop:'50%'}}>
     <Button icon='nfc' textColor='white'  
      style={{backgroundColor:'#023E88', marginHorizontal:20, height:110,justifyContent:'center'}} 
  onPress={/*emulateNFC*/() => console.log('ok')}>
       <Text style={{color:'white', textAlign:'center',justifyContent:'center'}}>Pagar</Text>
     </Button>
     <Button  textColor='white'  
      style={{backgroundColor:'#023E88', marginHorizontal:20, marginVertical:40}} 
  onPress={()=> navigation.navigate('ScanToPay')}>
       <Text style={{color:'white'}}><Fontisto name='qrcode'/> Pagar</Text>
     </Button>
    </View>
  </View>
  )
  }
const styles = StyleSheet.create({
  sectionConatiner:{
   flex:1,
  }
})
import React, { useEffect, useState } from 'react'
import {View , Text, SafeAreaView, TouchableOpacity, StyleSheet, ToastAndroid, Dimensions} from 'react-native'
import { Button } from 'react-native-paper'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
//import { HCESession, NFCTagType4NDEFContentType, NFCTagType4 } from 'react-native-hce';

import NfcManager from 'react-native-nfc-manager';

import Toast from 'react-native-toast-message';
import { Fontisto } from '@expo/vector-icons';
import { HomeParamList } from '../../Navigator/types';
import { StackScreenProps } from '@react-navigation/stack';

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;


interface PayScreenProps
  extends StackScreenProps<HomeParamList, "PayScreen"> {}
export const PayScreen = ( {navigation, route}:PayScreenProps) => {

  const {barCode,code,entityName,holderName} = route.params

let session;
const [hasNfc, setHasNFC ] = useState<any>(null);
const [loadingNfc, setloadingNfc] = useState<boolean>(false)

useEffect(() => {
  const checkIsSupported = async () => {
    const deviceIsSupported = await NfcManager.isSupported()

    setHasNFC(deviceIsSupported);
  
  }

  checkIsSupported()
}, [])
/*
const startSession = async () => {

  const isEnabled = await NfcManager.isEnabled();

     if (!isEnabled) {
            await HCESession.setNFCEnabled(true);
            console.log('NFC enabled');
          }

  const data = {
    barCode:barCode,
    clientName: holderName,
    cardNumber: code,
    entityHolder:entityName
   
  };

  const tag = new NFCTagType4({
    type: NFCTagType4NDEFContentType.Text,
    content: JSON.stringify(data),
    writable: false
  });
 try {
       setloadingNfc(true);
       session = await HCESession.getInstance();
       session.setApplication(tag);
       await session.setEnabled(true);
        setloadingNfc(false);
        Toast.show({
              type: "success",
              text1: "Éxito",
              text2: `Pago realizado correctamente`,
            });
           navigation.pop();   
 }
  catch(error){
     Toast.show({
              type: "error",
              text1: "Error",
              text2: `No se pudo realizar el pago`,
          });
  }

}
if( loadingNfc) {
  return <Text>Pagando ....</Text>
}
startSession();
*/

  return (


 <View>
         <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      
    <Text style={{fontSize:22, textAlign:'center',marginTop:50, fontFamily:'Poppins-Medium'}}>Activa el NFC en el dispositivo</Text>
    <View style={styles.butonContainer}>
  { (hasNfc) ?  <Button icon='nfc' textColor='white'  
      style={styles.boton} 
  onPress={/*startSession*/ ()=> console.log('ij')}>
       <Text style={styles.textBoton}>Pagar con NFC</Text>
     </Button>:null }
     <Button icon='qrcode'  textColor='white'  
      style={styles.boton} 
  onPress={()=> navigation.navigate('ScanToPay')}>
       <Text style={styles.textBoton}>Escanear QR </Text>
     </Button>


   {/*  <Button  textColor='white'  
      style={{backgroundColor:'#023E88', marginHorizontal:20, height:'30%', marginVertical:40,}} 
  onPress={()=> navigation.navigate('ScanToPay')}>
       <Text
        style={{color:'white', textAlign:'center',justifyContent:'center', 
        fontFamily:'Poppins-Medium'}}><Fontisto name='qrcode'/> Pagar</Text>
  </Button>*/}
    </View>
  </View>
  )
  }
const styles = StyleSheet.create({
  sectionConatiner:{
   flex:1,
  },
  butonContainer : {
    
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 20,
     // width:'90%',
      marginHorizontal:20,
      shadowColor: '#b9b9b9',
      marginTop:'85%',
     
    justifyContent:'space-around'
  },
  boton : {
    backgroundColor:'#023E88',
    
      height: height * 0.095,
      marginVertical:10,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    justifyContent:'center',
  },
  textBoton: {
    color:'white',
     textAlign:'center',
     justifyContent:'center',
      fontSize:20
  }
})
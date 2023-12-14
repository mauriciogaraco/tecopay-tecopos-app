import React, { useEffect, useState } from 'react'
import {View , Text, SafeAreaView, TouchableOpacity, StyleSheet, ToastAndroid, Dimensions} from 'react-native'
import { Button, Modal, Portal } from 'react-native-paper'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
import { HCESession, NFCTagType4NDEFContentType, NFCTagType4 } from 'react-native-hce';

import NfcManager from 'react-native-nfc-manager';

import Toast from 'react-native-toast-message';
import { Fontisto } from '@expo/vector-icons';
import { HomeParamList } from '../../Navigator/types';
import { StackScreenProps } from '@react-navigation/stack';



import Lottie from "lottie-react-native";
import opeAnimation from "../../../assets/lotties/Animation - payment.json";
import loadAnimation from "../../../assets/lotties/Animation - payLoading.json";



import LottieView from 'lottie-react-native';

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

interface PayScreenProps
  extends StackScreenProps<HomeParamList, "PayScreen"> {}
export const PayScreen = ( {navigation, route}:PayScreenProps) => {

  const {barCode,code,entityName,holderName} = route.params

let session;
const [hasNfc, setHasNFC ] = useState<any>(null);


const [loading, setLoading] = useState(false);
const [modalVisible, setModalVisible] = useState(false);
   
      
const handleCloseModal = () => {
  setModalVisible(false);
  setLoading(false);
 }


useEffect(() => {
  const checkIsSupported = async () => {
    const deviceIsSupported = await NfcManager.isSupported()

    setHasNFC(deviceIsSupported);
  
  }

  checkIsSupported()
}, [])

const startSession = async () => {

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

        setLoading(true);
       setModalVisible(true);
       session = await HCESession.getInstance();
       session.setApplication(tag);
       await session.setEnabled(true);
       
        Toast.show({
              type: "success",
              text1: "Éxito",
              text2: `Pago realizado correctamente`,
            });
         handleCloseModal();
           navigation.pop();   
 }
  catch(error){
   handleCloseModal();
     Toast.show({
              type: "error",
              text1: "Error",
              text2: `No se pudo realizar el pago`,
          });
  }

}
 
/*if( loadingNfc) {
  return (
    <View style={{  justifyContent: 'center', alignItems: 'center',marginVertical:'40%' }}>
    <Text style={{fontSize:24, fontFamily:'Poppins-Medium'}}>Realizando el pago</Text>
  <Lottie
    source={loadAnimation}
    autoPlay
    loop
    style={{ width: 300, height: 300 }}
  />
</View>
  )
}*/
//startSession();

 
  return (


 <View>
         <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      
      <View style={{  justifyContent: 'center', alignItems: 'center',marginVertical:'10%' }}>
        <Text style={{fontSize:24, fontFamily:'Poppins-Medium'}}>Forma de pago</Text>
      <Lottie
        source={opeAnimation}
        autoPlay
        loop
        style={{ width: 250, height: 250 }}
      />
    </View>
    <View style={styles.butonContainer}>
  { (hasNfc) ?  <Button icon='nfc' textColor='white'  
      style={styles.boton} 
  onPress={startSession }>
       <Text style={styles.textBoton}>Pagar con NFC</Text>
     </Button>:null }
     <Button icon='qrcode'  textColor='white'  
      style={styles.boton} 
  onPress={()=> navigation.navigate('ScanToPay',{
    code: code
  })}>
       <Text style={styles.textBoton}>Escanear QR </Text>
     </Button>
     <Portal>
                                
          <Modal visible={modalVisible} onDismiss={handleCloseModal} contentContainerStyle={{ backgroundColor: 'white', padding: 20 }}>
            <LottieView
              source={loadAnimation} 
              autoPlay
              loop={false}
              
            />
            <Text 
            style={{fontFamily:'Poppins-Medium',fontSize:20,marginTop:'20%',
             textAlign:'center',justifyContent:'center'}}>Realizando el pago...</Text>
          </Modal>
        </Portal>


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
      marginTop:'15%',
     
    justifyContent:'space-around'
  },
  boton : {
    backgroundColor:'#023E88',
    
      height: height * 0.080,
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
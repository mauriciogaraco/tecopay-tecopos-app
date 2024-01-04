//import { BarCodeScanner } from "expo-barcode-scanner";

import { Dimensions, Modal, ScrollView, StyleSheet, Text, View , Image} from "react-native";
import { useTransferMutation } from "../../store/api/cardApi";
import { useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { stylesRegister } from "../Auth/LoginScreen";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { Button, Portal, Provider, TextInput } from "react-native-paper";

import { palette } from "../../theme/colors";
import { HomeParamList } from "../../Navigator/types";
import { StackScreenProps } from "@react-navigation/stack";
import { validateAmount } from "../../utils/validation";
import React, { useState } from "react";

import Lottie from "lottie-react-native";
import opeAnimation from "../../../assets/lotties/Animation - loadTransfer.json";

import LottieView from 'lottie-react-native';

interface FormToTranferScreenProps
  extends StackScreenProps<HomeParamList, "FormToTransferScreen"> {}

  const width = Dimensions.get("window").width;
  const height = Dimensions.get("window").height;

export function FormToTransferScreen({navigation,route}:FormToTranferScreenProps) {

   const {source , target} = route.params

   const [loading, setLoading] = useState(false);
   const [modalVisible, setModalVisible] = useState(false);
      
   const handleCloseModal = () => {
    setModalVisible(false);
    setLoading(false);
   }
      
    const {
        handleSubmit,
        control,
        setFocus,
        formState: { isSubmitting, isValid, isDirty },
      } = useForm({
        defaultValues: {
            source: `${source}`,
            target: `${target}`,
            amount:""
        },
      });

      const [tranfer, { isSuccess, status }] = useTransferMutation();

      const onTransfer = async (data: any) => {
        setLoading(true);
        setModalVisible(true);

        const TransferData = {
            source: source,
            target: data.target,
            amount: data.amount
        };
    try{
     const transferResult = await tranfer(TransferData)
          .unwrap()
          if (transferResult) {
            // La transferencia fue exitosa
            handleCloseModal();
            Toast.show({
              type: 'success',
              text1: 'Éxito',
              text2: 'Transferencia realizada',
            });
            navigation.navigate('ProtectedScreen');
          }
        }
        catch (error:any) {
          // Error al realizar la transferencia
          handleCloseModal();
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: error.data,
          });
 
      }
      finally {
        setLoading(false);
      }
    }
      
      
     return (
      <Provider>
      <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <ScrollView
        style={stylesRegister.scrollViewContainer}
        showsVerticalScrollIndicator={false}
      >
       <View style={stylesRegister.containerStyle}>
          <View style={stylesRegister.sliderContainerStyle}>
            <Image
              source={require("../../../assets/logo-w.png")}
              resizeMode="contain"
              resizeMethod="resize"
              style={stylesRegister.logo}
            />
          </View>
        </View>
        <View style={stylesRegister.viewContainer}>
          <View style={styles.card}>
            <View style={{ marginHorizontal: "auto", justifyContent:'center',alignItems:'center' }}>
             
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                
                    padding: 4,
                  }}
                >
                </View>
              </View>
           
              <View><Text style={{fontSize:18, fontFamily:'Poppins-Medium'}}>Cuenta a transferir</Text></View>
               <TextInputController
                controller={{
                  name: "target",
                 
                  control: control as any,
                }}
                style={styles.newInput}
                
                dense
                disabled
                textColor= '#000'
                autoCapitalize={"none"}
                returnKeyType="next"
               
              />
              <View><Text style={{fontSize:20,marginVertical:20,  fontFamily:'Poppins-Medium'}}>Introducir el monto</Text></View>
              <TextInputController
                controller={{
                  name: "amount",
                  rules: {
                    required: {
                      value: true,
                      message: " Monto a transferir requerido",
                    },
                    validate : {validateAmount}
                  },

                  control: control as any,
                }}
                
                style={styles.input}
                placeholder="Monto a transferir"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                keyboardType="numeric"
                returnKeyType="next"
               
                outlineStyle={{ borderRadius: 20 }}
               
              />
            </View>
            <View >
              <Button
                style={[styles.btnLogIn]}
                mode="contained"
                buttonColor={palette.primary}
                rippleColor={palette.datesFilter}
                onPress={handleSubmit(onTransfer)}
                textColor={palette.white}
                loading={isSubmitting}
                disabled={
                  (isDirty && !isValid) || isSubmitting /*|| isLoading*/
                }
                labelStyle={{
                  fontSize: 15,
                  fontFamily:'Poppins-Medium'
                }}
              >
                {isSubmitting ? "Confirmando" : "Confirmar"}
              </Button>
            </View>
            <Portal>
                                {/*@ts-ignore*/}
          <Modal visible={modalVisible} onDismiss={handleCloseModal} contentContainerStyle={{ backgroundColor: 'white', padding: 20 }}>
            <LottieView
              source={opeAnimation} // Reemplaza con la ubicación y el nombre del archivo de animación Lottie
              autoPlay
              loop={true}
              
            />
            <Text 
            style={{fontFamily:'Poppins-Medium',fontSize:20,marginTop:'20%',
             textAlign:'center',justifyContent:'center'}}>Realizando transferencia...</Text>
          </Modal>
        </Portal>
        </View>
      </ScrollView>
    </View>
    </Provider>
     )
}

const styles = StyleSheet.create({
    viewContainer: {
      marginRight: 40,
      marginLeft: 40,
      marginTop: 20,
      // flex: 1,
      // backgroundColor: "#20a17c",
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 20,
      width:width *0.8,
      marginHorizontal:'auto',
      shadowColor: '#000',
      marginTop:'10%',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    textLogIn: {
      // marginTop: 15,
      fontWeight: "bold",
      fontSize: 22,
      alignSelf: "center",
      fontFamily:'Poppins-Medium'
    },
  
    input: {
      width: width * 0.7,
      height: 35,
      backgroundColor: palette.white,
      borderColor: palette.icons,
      // borderRadius: 100,
      // paddingLeft: 20,
      paddingVertical: 5,
      marginVertical: 5,
    },
    newInput :{
      width: width * 0.7,
      height: 35,
      backgroundColor: palette.white,
      borderColor: palette.white,
      // borderRadius: 100,
      // paddingLeft: 20,
      paddingVertical: 5,
      marginVertical: 5,
    },
  
  
    btnLogIn: {
       marginTop: '40%', // usa los flex style para posicionar los elementos
      
    
      width: 240,
      marginHorizontal:25
      // height: 50,
    },
})
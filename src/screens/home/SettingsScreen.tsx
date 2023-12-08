import React, { useState } from "react";
import { View, Text, StyleSheet, Image, Pressable, Dimensions, ScrollView } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { palette } from "../../theme/colors";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { useForm } from "react-hook-form";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import { loginStyles } from "../../theme/loginTheme";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { StackScreenProps } from "@react-navigation/stack";
import { HomeParamList } from "../../Navigator/types";

import SettingSvg from '../../../assets/12291283_Wavy_Tech-31_Single-12.svg'
import moment from 'moment';
import 'moment/locale/es'; // Importa el idioma español para moment
import { stylesRegister } from "./RequestCardScreen";
import { useEditMinAmountMutation, useEditPinMutation } from "../../store/api/cardApi";
import { EditMinAmount, EditPinArg } from "../../store/intefaces";
import { validateAmount } from "../../utils/validation";



import Lottie from "lottie-react-native";
import settingsAnimation from "../../../assets/lotties/Animation - settings.json";



const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

interface SettingssScreenProps
  extends StackScreenProps<HomeParamList, "SettingsScreen"> {}


export const SettingsScreen = ({route,navigation}:SettingssScreenProps) => {

  const [editPin, { isSuccess }] = useEditPinMutation();

  const [editMinAmount] = useEditMinAmountMutation();

 const {entityName,expiratedAt,code} = route.params
  
  const [showPassword, setShowPassword] = useState(false);

  const [viewPin, setviewPin] = useState<boolean>(false);
  const [viewAmount, setviewAmount] = useState<boolean>(false);


  const {
    handleSubmit,
    control,
    setFocus,
    reset,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      securityPin: "",
      address: `${code}`,
      newSecurityPin: "",
      confirmPin: "",
      newMinAmount: ""
    },
  });
  const showPin = () => {
    if (!viewPin) {
      setviewPin(true);
      setviewAmount(false)
    }

     else {
      setviewPin(false)

    } 
  }
  const showAmount = () => {
    if (!viewAmount) {
      setviewPin(false);
      setviewAmount(true)
    }

     else {
      setviewAmount(false)

    } 
  }
  const formatDate = (date: any) => {
    moment.locale('es'); // Establece el idioma a español para moment
    return moment(date).format('DD-MMM-YYYY');
  };
  const onSetPin = async (data: EditPinArg) => {

    if(data.newSecurityPin !== data.confirmPin) {
      Toast.show({
        type: "error",
        text1: `Error`,
        text2: `Las Contraseñas no coinciden`,
      });
      return;
    }
    
    else {
      const editPinData = {
        address: code,
        newSecurityPin: data.newSecurityPin,
        confirmPin: data.confirmPin  
        };
        await editPin(editPinData)
          .unwrap()
          .then((res) => {
            Toast.show({
              type: "success",
              text1: "Èxito",
              text2: ` Pin cambiado`,
            });
            navigation.pop();
          })
          .catch((res: any) => {
            Toast.show({
              type: "error",
              text1: "Error",
              text2: `${res.data}`,
            });
          });
    }

   
  };
  const onSetMinAmount = async (data: EditMinAmount) => {
      const editMinAmountData = {
        address: code,
        securityPin : data.securityPin,
        newMinAmount: data.newMinAmount,
         
        };
        await editMinAmount(editMinAmountData)
          .unwrap()
          .then((res) => {
            Toast.show({
              type: "success",
              text1: "Èxito",
              text2: ` Se cambió el monto mínimo`,
            });
            navigation.pop();
          })
          .catch((res: any) => {
            
            Toast.show({
              type: "error",
              text1: "Error",
              text2: `${res.data}`,
            });
          });

 
  };

 /* if (isSuccess) {
    Toast.show({
      type: "success",
      text1: "Éxito",
      text2: ` Solicitud enviada`,
    });
   navigation.pop();
  }*/
     
  return (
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
      <View style={{ marginTop: 'auto' }}>
        <Text style={styles.text}>Emitida por:    {entityName}</Text>
        
        <Text style={styles.text}>
          Fecha de vencimiento:{' '} {formatDate(expiratedAt)}
        </Text>
      </View>
      {/*<View>
         <SettingSvg width={width} height={height*0.45}/>
  </View>*/}
 
      <View style={{ justifyContent:'flex-end', marginTop:'10%', marginHorizontal:40 }}>
      
          <View style={{alignItems:'center', marginTop:20}}>
         <Button
            style={{width:'140%',height:'auto', paddingVertical:5}}
            mode="contained"
            buttonColor={'#ffffff'}
            rippleColor={palette.datesFilter}
            onPress={showPin}
            textColor={'#4a4949'}
            labelStyle={{
              fontSize: 16,
              fontFamily:'Poppins-Medium'
            }}
            
          ><Fontisto name="player-settings" size={16} color="#636161"/>{' '} 
        Cambiar pin de seguridad {'  '} <Fontisto name={viewPin?'angle-down':'angle-right'} size={18} color="#636161" />
          </Button> 
          </View>
          {viewPin ? <>
          <View>
          
          <Text style={{ fontSize: 16,fontFamily:'Poppins-Medium', marginLeft: 10 }}>
            Nuevo pin de seguridad
          </Text>
          <TextInputController
            controller={{
              name: "newSecurityPin",
              control: control as any,
              rules: {
                required: { value: true, message: "Nuevo pin requerido" },
                validate : {validateAmount}
              },
            }}
            style={styles.input}
            placeholder="****"
            dense
            secureTextEntry={showPassword ? false : true}
            returnKeyType="done"
            keyboardType="numeric"
            right={
              <TextInput.Icon
                icon={() => (
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={24}
                    color={palette.icons}
                  />
                )}
                color={(isTextInputFocused) => "#c1c1c1"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />
        </View>
        <View>
          
          <Text style={{ fontSize: 16, marginLeft: 10, fontFamily:'Poppins-Medium' }}>
           Confirmar pin
          </Text>
          <TextInputController
            controller={{
              name: "confirmPin",
              control: control as any,
              rules: {
                required: { value: true, message: "Nuevo pin requerido" },
                validate : {validateAmount}
              },
            }}
            style={styles.input}
            placeholder="****"
            dense
            secureTextEntry={showPassword ? false : true}
            returnKeyType="done"
            keyboardType="numeric"
            
            right={
              <TextInput.Icon
                icon={() => (
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={24}
                    color={palette.icons}
                  />
                )}
                color={(isTextInputFocused) => "#c1c1c1"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />
        </View>
        <View
          style={{ alignItems: "center", position: "relative", marginVertical:20}}
        >
        <Button
            style={[styles.btnLogIn]}
            mode="contained"
            buttonColor={palette.primary}
            rippleColor={palette.datesFilter}
            onPress={handleSubmit(onSetPin)}
            textColor={palette.white}
            loading={isSubmitting}
            disabled={(isDirty && !isValid) || isSubmitting}
            labelStyle={{
              fontSize: 15,
              fontFamily:'Poppins-Medium'
            }}
          >
            Aceptar
          </Button>
        </View>

          </>: null}
          <View style={{alignItems:'center', marginTop:'5%'}}>
         <Button
            style={{width:'140%',height:'auto', paddingVertical:5 }}
            mode="contained"
            buttonColor={'#ffffff'}
            rippleColor={palette.datesFilter}
            onPress={showAmount}
            textColor={'#4a4949'}
            labelStyle={{
              fontSize: 16,
              fontFamily:'Poppins-Medium'
            }}
         
          > <Fontisto name="player-settings" size={16} color="#636161"/>{' '} 
        Configurar monto mínimo {'  '} <Fontisto name={viewAmount?'angle-down':'angle-right'}  size={18} color="#636161" />
          </Button> 
          
          {viewAmount ? <>
          <View>
          <Text style={{ fontSize: 16,fontFamily:'Poppins-Medium', marginLeft: 10 }}>
            Monto mínimo
          </Text>
          <TextInputController
            controller={{
              name: "newMinAmount",
              rules: {
                required: {
                  value: true,
                  message: "Nuevo monto requerido",
                },
              },
              control: control as any,
            }}
            style={styles.inputAmount}
            placeholder="50"
            dense
            textColor={palette.secondary}
            autoCapitalize={"none"}
            keyboardType="numeric"
            returnKeyType="next"
            right={<Image source={require("../../../assets/logo.png")} />}
          />
          <Text style={{ fontSize: 16, fontFamily:'Poppins-Medium', marginLeft: 10 }}>
            Pin de Seguridad
          </Text>
          <TextInputController
            controller={{
              name: "securityPin",
              control: control as any,
              rules: {
                required: { value: true, message: "Pin de seguridad requerida" },
              },
            }}
            style={styles.inputAmount}
            placeholder="****"
            dense
            secureTextEntry={showPassword ? false : true}
            returnKeyType="done"
            right={
              <TextInput.Icon
                icon={() => (
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={24}
                    color={palette.icons}
                  />
                )}
                color={(isTextInputFocused) => "#c1c1c1"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />
        </View>
        <View
          style={{ alignItems: "center", position: "relative", marginVertical:30 }}
        >
        <Button
            style={[styles.btnLogIn]}
            mode="contained"
            buttonColor={palette.primary}
            rippleColor={palette.datesFilter}
            onPress={handleSubmit(onSetMinAmount)}
            textColor={palette.white}
            loading={isSubmitting}
            disabled={(isDirty && !isValid) || isSubmitting}
            labelStyle={{
              fontSize: 15,
              fontFamily:'Poppins-Medium'
            }}
          >
            Aceptar
          </Button>
        </View>

          </>: null}
          
          </View>   
         {/* <View  style={{justifyContent:'center',alignItems:'center',marginTop:'40%'}}>
             <Lottie
              source={settingsAnimation}
              autoPlay
              loop
               // progress={1}
              style={{
              width: 250,
              height: 250,
              zIndex: 1000,
             // backgroundColor: "pink",
             }}
        
            /> 
            </View> */}
          </View>
          </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  text: {
    fontSize:16,
    textAlign:'center',
    marginHorizontal: 20,
    marginVertical:6,
    fontFamily:'Poppins-Medium'
  },
  input: {
    width: '100%',
    height: 28,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    borderRadius: 100,
    borderWidth: 2,
    paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 7,
  },
  inputAmount: {
    width: width * 0.77,
    height: 28,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    borderRadius: 100,
    borderWidth: 2,
    paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 7,
  },
  btnLogIn: {
    width: width * 0.8,
  },
 
});

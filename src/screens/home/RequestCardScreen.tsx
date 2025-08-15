import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { palette } from "../../theme/colors";
import Layout from "../../utils/Layout";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { useForm } from "react-hook-form";
import { validateEmail } from "../../utils/validation";
import { Fontisto } from "@expo/vector-icons";
import { loginStyles } from "../../theme/loginTheme";
import RadioButtonController from "../../components/atoms/formControls/RadioButtonController";
import { useRequestMutation } from "../../store/api/cardApi";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { NavigationProp } from "@react-navigation/native";
import { NavBar } from "../../components/atoms/NavBar";
import { stylesHome } from "./ProtectedScreen";

import PickerController from "../../components/atoms/formControls/PickerController";
import RadioBoxController from "../../components/atoms/formControls/RadioBoxController";
import CheckBoxController from "../../components/atoms/formControls/CheckBoxController";
import { useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/slices/sessionSlice";
import PickerControllerAccAso from "../../components/atoms/formControls/PickerControllerAccAso";



const width = Layout.window.width;


const negocios = 
 [
  {id:"1", name:'Tecopos'},
  
  {id:"3", name:'Aceña'},
]



type RequestScreenProps = {
  navigation: NavigationProp<any, any>;
};
export const RequestCardScreen = ({ navigation }: RequestScreenProps) => {
  const [request, { isSuccess, status }] = useRequestMutation();
  const user = useAppSelector(selectCurrentUser);

  const {
    handleSubmit,
    control,
    setFocus,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      holderName: `${user?.displayName || ""}`,
      observations: "",
      priority: "NORMAL",
      
    },
  });

  const onRequest = async (data: any) => {
    const requestData = {
      holderName: data.holderName,
      observations: data.observations,
      priority: data.priority,
    };
    await request(requestData)
      .unwrap()
      .then((res) => {
        Toast.show({
          type: "success",
          text1: "Èxito",
          text2: ` Solicitud Enviada`,
        });
        navigation.navigate("ProtectedScreen");
      })
      .catch((res: any) => {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: `${res.data}`,
        });
      });
  };

  if (isSuccess) {
    Toast.show({
      type: "success",
      text1: "Éxito",
      text2: ` Solicitud enviada`,
    });

    navigation.navigate("ProtectedScreen");
  }

 /* let userFullnames = negocios.items.map(function(item:any){
    return `${item.id} ${item.name}`;
})

console.log(userFullnames);*/

  return (
    <View>
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor={palette.primary}
        translucent={false}
      />
      <ScrollView
        style={stylesRegister.scrollViewContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={stylesHome.containerStyle}>
          <View style={stylesHome.sliderContainerStyle}>
            <View style={{flexDirection:'row',marginLeft:-70, marginBottom:50}}>
               <Image
                  source={require("../../../assets/logo-w-copia.png")}
                  resizeMode="contain"
                   resizeMethod="resize"
                   style={stylesHome.logo}
                />
                <Text style={{fontSize:30, color:'#fff', marginTop:24, fontFamily:'Poppins-Medium'}}>Tecopay</Text>
               <View style={stylesHome.container}>
               <NavBar
          onProfile={() => {
            // navigation.dispatch(
            //   CommonActions.navigate({
            //     name: "ProfileNavigator",
            //   })
            // );
            //@ts-ignore
            navigation.navigate("ProfileNavigator", {
              screen: "PerfilScreen",
            });
          }}
          //@ts-ignore
          onNotifications={() => navigation.navigate("NotificationScreen")}
        />
      </View>
            </View>
          </View>
        </View>
        <View style={stylesRegister.viewContainer}>
        <View style={{flexDirection:'row'}}>
          <Button 
          rippleColor={'#ffffffa8'}
          onPress= {()=> navigation.navigate("MyCardsScreen")}>
        
          <Fontisto name="angle-left" size={16} color="#636161"/>{'      '} 
        
          </Button>
          <Text style={{color:'#000', fontSize:18, fontFamily:'Poppins-Medium', marginTop:4}}>Solicitar tarjeta</Text>
           
        </View>
          <View style={stylesRegister.formContainer}>
            
         
            <View style={{ marginHorizontal: "auto" }}>
              <View
                style={{
                  marginBottom: 10,
                  backgroundColor: "#EFEFEF",
                  width: 280, // las medidas ponlas relativas a las dimensiones de la pantalla con Layout.window.width
                  borderRadius: 20,
                  height: 40,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                    backgroundColor:'#f3f4f6',
                    height:42,
                    borderRadius:40,
                
                  }}
                >
                    <RadioButtonController
                    controller={{
                      name: "priority",
                      control: control as any,
                    }}
                    data={{ key: "EXPRESS", label: "Express" }}
                  />
                  <RadioButtonController
                    controller={{
                      name: "priority",

                      control: control as any,
                    }}
                    data={{ key: "NORMAL", label: "Normal" }}
                  />
                
                </View>
              </View>
              
           
              <TextInputController
                controller={{
                  name: "holderName",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="Nombre del titular"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="person" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
               <PickerController
              controller={{   control: control as any, name: "accountTagId" }}
              label="Selecciona negocio"
              
              data={negocios.map(item => {
                return {
                    label: item.name,
                    value: item.id,
                };
            })}
            /> 
              <PickerControllerAccAso
              controller={{   control: control as any, name: "accountAsociated" }}
              
              label="Asociar cuenta"
              data={[{value:"TEcopos" ,label:"Tecopos"},{value:"Gelato" ,label:"Gelato"}]}
            />   

              <TextInputController
                controller={{
                  
                  name: "observations",
                  rules: {
                    required: {
                      value: true,
                      message: "Observaciones requeridas",
                    },
                  },

                  control: control as any,
                }}
                
                style={styles.inputObservations}
                placeholder="Obervaciones"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                multiline={true}
                returnKeyType="next"
                outlineStyle={{ borderRadius: 20 }}   
              /> 
            
         

            </View>
            <View>
              <Button
                style={[styles.btnLogIn]}
                mode="contained"
                buttonColor={palette.primary}
                rippleColor={palette.datesFilter}
                onPress={handleSubmit(onRequest)}
                textColor={palette.white}
                loading={isSubmitting}
                disabled={
                  (isDirty && !isValid) || isSubmitting /*|| isLoading*/
                }
                labelStyle={{
                  fontSize: 18,
                  fontFamily:'Poppins-Medium',
                  justifyContent:'center',
                  alignItems:'center',
                  marginBottom:2
                }}
              >
                {isSubmitting ? "Confirmando   " : "Confirmar"}
              </Button>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  viewContainer: {
    marginRight: 40,
    marginLeft: 40,
    marginTop: 20,
    // flex: 1,
    // backgroundColor: "#20a17c",
  },

  formContainer: {
    // flex: 1,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    width: 280,
    height: 40,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    // borderRadius: 100,
    // paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 5,
  },
  inputObservations: {
    width: 280,
    height: 80,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    // paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 2,
  },

  btnLogIn: {
    marginTop: "4%", // usa los flex style para posicionar los elementos
    width: 280,
    height: 48,
    borderRadius:100,
    alignItems:'center',
    justifyContent:'center'
  },
});
export const stylesRegister = StyleSheet.create({
  scrollViewContainer: {
    backgroundColor: "#fff",
  },


  viewContainer: {
    marginRight: 40,
    marginLeft: 40,
    // marginTop: 20,
    // flex: 1,
    // backgroundColor: "#20a17c",
  },

  formContainer: {
    // flex: 1,
   // paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: "#3425ad",
  },
});

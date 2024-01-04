import React, { useContext, useState } from "react";
import { Fontisto, Ionicons } from "@expo/vector-icons";

import {
  View,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Image,
  ToastAndroid,
  Dimensions,
  Modal,
} from "react-native";
import { TextInput, Button } from "react-native-paper";

import { loginStyles } from "../../theme/loginTheme";
import { validateEmail } from "../../utils/validation";
import { StackScreenProps } from "@react-navigation/stack";

import { palette } from "../../theme/colors";

import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";

import { useLoginMutation } from "../../store/api/authApi";
import Toast from "react-native-toast-message";
import { useForm } from "react-hook-form";

import TextInputController from "../../components/atoms/formControls/TextInputController";
import { AuthenticationParamList } from "../../Navigator/types";

//import { AuthContext } from '../../Redux/authContext'

interface Props
  extends StackScreenProps<AuthenticationParamList, "GetPasswordScreen"> {}

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const GetPasswordScreen = ({ navigation }: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const [login, { isLoading }] = useLoginMutation();
  
  const [modalVisible, setModalVisible] = useState(false);

  const {
    handleSubmit,
    control,
    setFocus,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = async (data: any) => {
    const loginData = { email: data.email, password: data.password };

    await login(loginData)
      .unwrap()
      .catch((res: any) => {
        Toast.show({
          type: "error",
          text1: "Error",
          text2: `${res.data}`,
        });
      });
  };

  const pressEye = () => {
    if (!showPassword) {
      setShowPassword(true);
    } else {
      setShowPassword(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "android" ? "height" : "padding"}
      style={{ flex: 1 }}
    >
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor= {palette.primary}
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

        <View style={styles.viewContainer}>
          <View style={styles.formContainer}>
            <View style={{flexDirection:'row', justifyContent:'center', alignItems:'center', marginBottom:20}}>
            <Button onPress={()=> navigation.navigate('LoginScreen')} rippleColor={palette.white}>
                <Fontisto name="angle-left" color={'#514b4b'} size={18}/>
            </Button>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:20, marginRight:20, marginLeft:10}}>Recuperar contraseña</Text>
            </View>
            
            <View style={{ marginHorizontal: "auto" }}>
              <TextInputController
                controller={{
                  name: "email",
                  rules: {
                    required: {
                      value: true,
                      message: "Correo electrónico requerido",
                    },
                    validate: { validateEmail },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="Correo electr&oacute;nico"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="email" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
              
            </View>
            
            
            <Button
              style={[styles.btnLogIn]}
              mode="contained"
              buttonColor={palette.primary}
              rippleColor={palette.datesFilter}
              onPress={()=> setModalVisible(true)}
              textColor={palette.white}
              loading={isSubmitting}
              disabled={(isDirty && !isValid) || isSubmitting || isLoading}
              labelStyle={styles.textLogIn}
            >
              {isSubmitting ? "Iniciando sesión" : "Acceder"}
            </Button>
            
            <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}>
        <View style={stylesRegister.centeredView}>
          <View style={stylesRegister.modalView}>
          
            <View style={stylesRegister.blueView} >
               <View style={{justifyContent:'space-between',flexDirection:'row',  marginTop:6}}>
                 <Text style={{color:'white',
                     justifyContent:'center',
                    textAlign:'center',
                    margin:6,
                    marginLeft:14,
                   fontSize:20,
                   fontFamily:'Poppins-Medium'}}>Información</Text>
                <Button
               rippleColor={palette.primary}
               onPress={()=> setModalVisible(false)}>
                <Text><Fontisto name="close" size={20} color={'#fff'}/></Text>
                </Button> 
            </View>
            </View>
               <View style={{ justifyContent:'center', alignItems:'center', padding:12, }}>
                 <Text><Fontisto name="info" color={palette.primary} size={24} /></Text>
                 
                 <Text style={{marginVertical:10,
                 fontFamily:'Poppins-Medium',
                 fontSize:15
                 }}>Para recuperar su contraseña se le ha enviado un código de seguridad al 
                     correo electrónico registrado :<Text style={{color:palette.primary}}> dev@tecopos.com</Text>
                     </Text>
               </View>
          </View>
        </View>
      </Modal>

          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export const stylesRegister = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      },
      modalView: {
        backgroundColor: 'white',
        width: width *0.9,
        borderRadius:10,
        
        alignItems: 'center',
        elevation: 5,
      },
      modalText: {
        marginBottom: 20,
      },
      blueView: {
        width: '100%',
        height: 50,
        borderTopLeftRadius:10,
        borderTopRightRadius:10,
        backgroundColor: palette.primary,
        
      },

  scrollViewContainer: {
    backgroundColor: "#fff",
  },
  containerStyle: {
    alignSelf: "center",
    width: width,
    overflow: "hidden",
    height: width * 0.6,
    marginBottom: 30,
  },
  sliderContainerStyle: {
    backgroundColor: palette.primary,
    borderRadius: width,
    width: width * 2,
    height: width * 2,
    // marginLeft: -(width / 2),
    position: "absolute",
    bottom: 0,
    overflow: "hidden",
    alignSelf: "center",
    justifyContent: "flex-end",
    // alignItems: "center",
  },
  logo: {
    width: '30%',
    height: '30%',
     marginTop: 350,
     
    alignSelf: "center",
    // backgroundColor: "pink",
  },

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
    // backgroundColor: "#3425ad",
  },

  btnLogIn: {
    marginTop: 20,
    width: 240,
    // height: 50,
  },
});
const styles = StyleSheet.create({
  viewContainer: {
    marginRight: 40,
    marginLeft: 40,
    marginTop: 20,
    // flex: 1,
    // backgroundColor: "#20a17c",
  },

  textLogIn: {
    
   marginBottom:2,
    fontSize: 18,
    alignSelf: "center",
    justifyContent:'center',
    fontFamily:'Poppins-Medium'
  },

  formContainer: {
    // flex: 1,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    width: 300,
    height: 40,
    backgroundColor: palette.white,
    paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 10,
  },
  inputPassword: {
    width: 300,
    height: 40,
    backgroundColor: palette.white,
    paddingLeft: 20,
    paddingVertical: 5,
    marginTop: 10,
  },
  btnLogIn: {
    marginTop: height * 0.25,
    width: 300,
     height: 55,
     borderRadius:100,
     alignItems:'center',
     justifyContent:'center'
  },
});

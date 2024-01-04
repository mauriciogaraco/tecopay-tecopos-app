import React, { useState } from "react";
import { Button, TextInput } from "react-native-paper";
import {
  Text,
  View,
  KeyboardAvoidingView,
  TouchableOpacity,
  Platform,
  Image,
  ScrollView,
  StyleSheet,
  ToastAndroid,
  Dimensions,
} from "react-native";

import { loginStyles } from "../../theme/loginTheme";

import { StackScreenProps } from "@react-navigation/stack";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { palette } from "../../theme/colors";

import { stylesRegister } from "./LoginScreen";

import Toast from "react-native-toast-message";

import { useForm } from "react-hook-form";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { validateEmail } from "../../utils/validation";
import {
  useLoginMutation,
  useRefreshTokenMutation,
} from "../../store/api/authApi";
import { useRegisterMutation } from "../../store/api/authApi";
import { AuthenticationParamList } from "../../Navigator/types";

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

interface Props
  extends StackScreenProps<AuthenticationParamList, "RegisterScreen"> {}

export const RegisterScreen = ({ navigation }: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const [register, { isLoading }] = useRegisterMutation();

 

  const {
    handleSubmit,
    control,
    setFocus,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      displayName: "",
      username: "",
      email: "",
      password: "",
      passwordConfirm: ""
    },
  });


  const onSubmit = async (data: any) => {

    if(data.password !== data.passwordConfirm) {
      Toast.show({
        type: "error",
        text1: `Error`,
        text2: `Las Contraseñas no coinciden`,
      });
      return;
    }
    else {
      const registerData = {
        displayName: data.displayName,
        username: data.username,
        email: data.email,
        password: data.password,
        passwordConfirm: data.password
      };
      
        await register(registerData)
      
        .unwrap()
        .catch((res: any) => {
          
       
          Toast.show({
            type: "error",
            text1: `Error`,
            text2: `${res.data}`,
          });
        });
        
     
    }
   
  
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor={palette.primary}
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
        <Text style={{fontFamily:'Poppins-Medium',fontSize:30, textAlign:'center'}}>Registrar usuario</Text>
          <View style={stylesRegister.formContainer}>
        
            <View style={{ marginHorizontal: "auto" }}>
              <TextInputController
                controller={{
                  name: "username",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre requerdio",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="Nombre y Apellidos"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="person" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
       
              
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
                      <TextInputController
                controller={{
                  name: "phone",
                  rules: {
                    required: {
                      value: true,
                      message: "Teléfono requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="Teléfono"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="mobile-alt" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
              <TextInputController
                controller={{
                  name: "password",
                  control: control as any,
                  rules: {
                    required: { value: true, message: "Contraseña requerida" },
                  },
                }}
                style={styles.input}
                placeholder="Contrase&ntilde;a"
                dense
                secureTextEntry={showPassword ? false : true}
                returnKeyType="done"
                onSubmitEditing={() => handleSubmit(onSubmit)()}
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color={palette.icons}
                      />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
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
              <TextInputController
                controller={{
                  name: "passwordConfirm",
                  control: control as any,
                  rules: {
                    required: { value: true, message: "Confirmación de contraseña requerida" },
                  },
                }}
                style={styles.input}
                placeholder="Confirmar contrase&ntilde;a"
                dense
                secureTextEntry={showPassword ? false : true}
                returnKeyType="done"
                onSubmitEditing={() => handleSubmit(onSubmit)()}
                left={
                  <TextInput.Icon
                    icon={() => (
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color={palette.icons}
                      />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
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
            <Button
              style={[stylesRegister.btnLogIn]}
              mode="contained"
              buttonColor={palette.primary}
              rippleColor={palette.datesFilter}
              onPress={handleSubmit(onSubmit)}
              textColor={palette.white}
              loading={isSubmitting}
              disabled={(isDirty && !isValid) || isSubmitting || isLoading}
              labelStyle={stylesRegister.textLogIn}
            >
              {isSubmitting ? "Registrándose..." : "Continuar"}
            </Button>

            <View style={loginStyles.newUserContainer}>
              <Text style={{ fontSize: 16 }}>¿Ya tienes cuenta?</Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.replace("LoginScreen")}
              >
                <Text style={loginStyles.btnRegisterText}>Inicia sesión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </KeyboardAvoidingView>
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

  textLogIn: {
    marginTop: 15,
    fontWeight: "bold",
    fontSize: 22,
    alignSelf: "center",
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
    borderColor: palette.icons,
    borderRadius: 100,

    paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 10,
  },
 
});

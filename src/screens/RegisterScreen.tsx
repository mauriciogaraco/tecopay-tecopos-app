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
} from "react-native";
import { Background } from "../components/Background";
import { TecoLogo } from "../components/TecoLogo";
import { loginStyles } from "../theme/loginTheme";

import { StackScreenProps } from "@react-navigation/stack";
import FocusAwareStatusBar from "../components/atoms/FocusAwareStatusBar";
import { palette } from "../theme/colors";
import Layout from "../components/utils/Layout";
import Formulario from "../components/utils/Formulario";
import { stylesRegister } from "./LoginScreen";
import FormularioRegister from "../components/utils/FormularioRegister";
import Toast from "react-native-toast-message";

import { useForm } from "react-hook-form";
import { Fontisto, Ionicons } from "@expo/vector-icons";
import TextInputController from "../components/atoms/formControls/TextInputController";
import { validateEmail } from "../utils/validation";
import {
  useLoginMutation,
  useRefreshTokenMutation,
} from "../store/api/authApi";
import { useRegisterMutation } from "../store/api/authApi";
import { AxiosError } from "axios";
import { AuthenticationParamList } from "../navigator/types";

interface Props
  extends StackScreenProps<AuthenticationParamList, "RegisterScreen"> {}

export const RegisterScreen = ({ navigation }: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const [register, { isLoading }] = useRegisterMutation();
  const [refresh, { isError }] = useRefreshTokenMutation();
  const [login] = useLoginMutation();
  const [ErrorRegister, setErrorRegister] = useState(false);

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
    },
  });

  const onSubmit = async (data: any) => {
    const registerData = {
      displayName: data.displayName,
      username: data.username,
      email: data.email,
      password: data.password,
    };

    await register(registerData)
      .unwrap()
      .catch((res: any) => {
        setErrorRegister(true);
        /*ToastAndroid.showWithGravity(
          `${res?.data}`,
          ToastAndroid.SHORT,
          ToastAndroid.CENTER
        );*/
        Toast.show({
          type: "success",
          text1: `${res.data}`,
          text2: "This is some something ",
        });
      });
  };

  const width = Layout.window.width;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#023E88"
        translucent={false}
      />
      <ScrollView
        style={stylesRegister.scrollViewContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={stylesRegister.containerStyle}>
          <View style={stylesRegister.sliderContainerStyle}>
            <Image
              source={require("../../assets/logo-w.png")}
              resizeMode="contain"
              resizeMethod="resize"
              style={stylesRegister.logo}
            />
          </View>
        </View>

        <View style={stylesRegister.viewContainer}>
          <View style={stylesRegister.formContainer}>
            <View style={{ marginHorizontal: "auto" }}>
              <TextInputController
                controller={{
                  name: "username",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre de usuario requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="user name"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
                right={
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
                  name: "displayName",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="Your name"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                onSubmitEditing={() => setFocus("password")}
                right={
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
                right={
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
              style={[styles.btnLogIn]}
              mode="contained"
              buttonColor={palette.primary}
              rippleColor={palette.datesFilter}
              onPress={handleSubmit(onSubmit)}
              textColor={palette.white}
              loading={isSubmitting}
              disabled={(isDirty && !isValid) || isSubmitting || isLoading}
              labelStyle={{
                fontSize: 15,
                fontWeight: "700",
              }}
            >
              {isSubmitting ? "Iniciando sesión" : "Registrarse"}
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
    width: 280,
    height: 35,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    borderRadius: 100,

    paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 10,
  },
  btnLogIn: {
    marginTop: 20,
    width: 240,
    // height: 50,
  },
});

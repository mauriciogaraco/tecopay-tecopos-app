<<<<<<< HEAD:src/screens/home/RequestCardScreen.tsx

import React, { useState } from 'react'
import { View,Text , StyleSheet, TouchableOpacity, ScrollView} from 'react-native'
import { Button, TextInput } from 'react-native-paper'
import { palette } from '../../theme/colors'
import Layout from '../../utils/Layout';
import TextInputController from '../../components/atoms/formControls/TextInputController';
import { useForm } from 'react-hook-form';
import { validateEmail } from '../../utils/validation';
import { Fontisto } from '@expo/vector-icons';
import { loginStyles } from '../../theme/loginTheme';
import RadioButtonController from '../../components/atoms/formControls/RadioButtonController';
import { useRequestMutation } from '../../store/api/cardApi';
import Toast from 'react-native-toast-message';
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar';
import { NavigationProp } from '@react-navigation/native';



=======
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import { palette } from "../theme/colors";
import Layout from "../utils/Layout";
import TextInputController from "../components/atoms/formControls/TextInputController";
import { useForm } from "react-hook-form";
import { validateEmail } from "../utils/validation";
import { Fontisto } from "@expo/vector-icons";
import { loginStyles } from "../theme/loginTheme";
import RadioButtonController from "../components/atoms/formControls/RadioButtonController";
import { useRequestMutation } from "../store/api/cardApi";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../components/atoms/FocusAwareStatusBar";
import { NavigationProp } from "@react-navigation/native";
>>>>>>> 3d4a3ac7ce439fc2e390529ea0bc5b7ad24cf715:src/screens/RequestCardScreen.tsx

const width = Layout.window.width;

type ReuqestScreenProps = {
  navigation: NavigationProp<any, any>;
};
export const RequestCardScreen = ({ navigation }: ReuqestScreenProps) => {
  const [request, { isSuccess, status }] = useRequestMutation();

  const {
    handleSubmit,
    control,
    setFocus,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      holderName: "",
      observations: "",
      priority: "NORMAL",
    },
  });

  const onRequest = async (data: any) => {
    const RequestData = {
      holderName: data.holderName,
      observations: data.observations,
      priority: data.priority,
    };
    await request(RequestData)
      .unwrap()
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
      text1: "Èxito",
      text2: ` Solicitud Enviada`,
    });
    console.log(status);
    navigation.navigate("ProtectedScreen");
  }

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
        <View style={stylesRegister.viewContainer}>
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
                    // marginBottom: 150,
                    padding: 4,
                  }}
                >
                  <RadioButtonController
                    controller={{
                      name: "priority",

                      control: control as any,
                    }}
                    data={{ key: "NORMAL", label: "Normal" }}
                  />

                  <RadioButtonController
                    controller={{
                      name: "priority",
                      control: control as any,
                    }}
                    data={{ key: "EXPRESS", label: "Express" }}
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
                  fontSize: 15,
                  fontWeight: "700",
                }}
              >
                {isSubmitting ? "Confirmando" : "Confirmar"}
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

  textLogIn: {
    // marginTop: 15,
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
    // borderRadius: 100,
    // paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 5,
  },
  inputObservations: {
    width: 280,
    height: 200,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    // paddingLeft: 20,
    paddingVertical: 5,
    marginVertical: 2,
  },

  btnLogIn: {
    // marginTop: 280, // usa los flex style para posicionar los elementos
    width: 240,

    // height: 50,
  },
});
export const stylesRegister = StyleSheet.create({
  scrollViewContainer: {
    backgroundColor: "#fff",
  },
  containerStyle: {
    alignSelf: "center",
    width: width,
    overflow: "hidden",
    height: width / 1,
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
    width: width - 100,
    height: 400,
    // marginTop: 350,
    // marginLeft: 235,
    alignSelf: "center",
    // backgroundColor: "pink",
  },

  viewContainer: {
    marginRight: 40,
    marginLeft: 40,
    // marginTop: 20,
    // flex: 1,
    // backgroundColor: "#20a17c",
  },

  textLogIn: {
    marginTop: 15,
    fontWeight: "bold",
    fontSize: 20,
    alignSelf: "center",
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

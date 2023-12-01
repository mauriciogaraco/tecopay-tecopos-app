import React, { useState } from "react";
import { View, Text, StyleSheet, Image, Pressable, Dimensions } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { palette } from "../../theme/colors";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { useForm } from "react-hook-form";
import { Ionicons } from "@expo/vector-icons";
import { loginStyles } from "../../theme/loginTheme";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { StackScreenProps } from "@react-navigation/stack";
import { HomeParamList } from "../../Navigator/types";

import SettingSvg from '../../../assets/12291283_Wavy_Tech-31_Single-12.svg'
import moment from 'moment';
import 'moment/locale/es'; // Importa el idioma español para moment



const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

interface SettingssScreenProps
  extends StackScreenProps<HomeParamList, "SettingsScreen"> {}


export const SettingsScreen = ({route}:SettingssScreenProps) => {

 const {entityName,expiratedAt} = route.params
    const [date, setDate] = useState(new Date());

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = () => {
    reset({
      amount: "",
      password: "",
    });
    console.log("se guardo con exito");
    Toast.show({
      type: "success",
      text1: "success",
      text2: "Mensaje de Èxito",
      position: "top",
      topOffset: 9,
    });
  };
  const {
    handleSubmit,
    control,
    setFocus,
    reset,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm({
    defaultValues: {
      amount: "",
      password: "",
    },
  });
  const formatDate = (date: any) => {
    moment.locale('es'); // Establece el idioma a español para moment
    return moment(date).format('D [de] MMMM [de] YYYY');
  };

  return (
    <View>
        <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={{ marginTop: height * 0.15 }}>
        <Text style={styles.text}>Emitida por:    {entityName}</Text>
        
        <Text style={styles.text}>
          Fecha de Vencimiento:{'                                        '} 
          {formatDate(expiratedAt)}
        </Text>
      </View>
      <View>
         <SettingSvg width={width} height={height*0.5}/>
      </View>
     {/* <View style={{ marginVertical: 100, marginHorizontal: 40 }}>
        <View>
          <Text style={{ fontSize: 16, fontWeight: "500", marginLeft: 10 }}>
            Importe mínimo
          </Text>
          <TextInputController
            controller={{
              name: "amount",
              rules: {
                required: {
                  value: true,
                  message: "campo obligatorio",
                },
              },
              control: control as any,
            }}
            style={styles.input}
            placeholder="300 "
            dense
            textColor={palette.secondary}
            autoCapitalize={"none"}
            keyboardType="numeric"
            returnKeyType="next"
            right={<Image source={require("../../../assets/logo.png")} />}
          />
          <Text style={{ fontSize: 16, fontWeight: "500", marginLeft: 10 }}>
            Pin de Seguridad
          </Text>
          <TextInputController
            controller={{
              name: "password",
              control: control as any,
              rules: {
                required: { value: true, message: "Contraseña requerida" },
              },
            }}
            style={styles.input}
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
          style={{ alignItems: "center", position: "relative", marginTop: 50 }}
        >
          <Button
            style={[styles.btnLogIn]}
            mode="contained"
            buttonColor={palette.primary}
            rippleColor={palette.datesFilter}
            onPress={handleSubmit(onSubmit)}
            textColor={palette.white}
            loading={isSubmitting}
            disabled={(isDirty && !isValid) || isSubmitting}
            labelStyle={{
              fontSize: 15,
              fontWeight: "700",
            }}
          >
            Aceptar
          </Button>
        </View>
          </View>*/}
    </View>
  );
};
const styles = StyleSheet.create({
  text: {
    fontSize: 20,
    textAlign:'center',
    marginHorizontal: 20,
    marginVertical:6,
    fontFamily:'Poppins-Medium'
  },
  input: {
    width: "100%",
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
    marginTop: 20,
    width: 240,

    // height: 50,
  },
});

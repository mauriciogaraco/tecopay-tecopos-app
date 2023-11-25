//import { BarCodeScanner } from "expo-barcode-scanner";

import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useTransferMutation } from "../../store/api/cardApi";
import { useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import FocusAwareStatusBar from "../../components/atoms/FocusAwareStatusBar";
import { stylesRegister } from "../Auth/LoginScreen";
import TextInputController from "../../components/atoms/formControls/TextInputController";
import { Button, TextInput } from "react-native-paper";
import { Fontisto } from "@expo/vector-icons";
import { palette } from "../../theme/colors";
import { HomeParamList } from "../../Navigator/types";
import { StackScreenProps } from "@react-navigation/stack";

interface FormToTranferScreenProps
  extends StackScreenProps<HomeParamList, "FormToTransferScreen"> {}

export function FormToTransferScreen({navigation,route}:FormToTranferScreenProps) {

   const {senderCardId , recieverCardScreen} = route.params
      
    const [tranfer, { isSuccess, status }] = useTransferMutation();
     
    const {
        handleSubmit,
        control,
        setFocus,
        formState: { isSubmitting, isValid, isDirty },
      } = useForm({
        defaultValues: {
            senderAccountId: `${senderCardId}`,
            receiverAccountId: `${recieverCardScreen}`,
            amount:""
        },
      });

      const onTransfer = async (data: any) => {
        const TransferData = {
            senderAccountId: data.senderAccountId,
            receiverAccountId: data.receiverAccountId,
            amount: data.amount
        };
        await tranfer(TransferData)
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
          text2: ` Transferencia realizada `,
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
                    flexDirection: "row",
                    justifyContent: "space-evenly",
                    // marginBottom: 150,
                    padding: 4,
                  }}
                >
                </View>
              </View>

              <TextInputController
                controller={{
                  name: "senderAccountId",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="cuenta remitente"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                right={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="arrow-right" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
               <TextInputController
                controller={{
                  name: "receiverAccountId",
                  rules: {
                    required: {
                      value: true,
                      message: "Nombre requerido",
                    },
                  },
                  control: control as any,
                }}
                style={styles.input}
                placeholder="cuenta a transferir"
                dense
                textColor={palette.secondary}
                autoCapitalize={"none"}
                returnKeyType="next"
                right={
                  <TextInput.Icon
                    icon={() => (
                      <Fontisto name="arrow-left" size={22} color="#c1c1c1" />
                    )}
                    color={(isTextInputFocused) => "#c1c1c1"}
                  />
                }
              />
              <TextInputController
                controller={{
                  name: "amount",
                  rules: {
                    required: {
                      value: true,
                      message: " Monto a transferir requerido",
                    },
                  },

                  control: control as any,
                }}
                style={styles.input}
                placeholder="monto a transferir"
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
                  fontWeight: "700",
                }}
              >
                {isSubmitting ? "Confirmando" : "Confirmar"}
              </Button>
            </View>
          
        </View>
      </ScrollView>
    </View>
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
       marginTop: 280, // usa los flex style para posicionar los elementos
      
    
      width: 240,
      marginHorizontal:25
      // height: 50,
    },
})
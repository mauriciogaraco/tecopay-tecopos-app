//import { BarCodeScanner } from "expo-barcode-scanner";

import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { usePayQrMutation, useTransferMutation } from "../../store/api/cardApi";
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
import { validateAmount } from "../../utils/validation";

interface FormToPayScreenProps
  extends StackScreenProps<HomeParamList, "FormToPayScreen"> {}
  
  const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const FormToPayScreen = ({navigation,route}:FormToPayScreenProps) => {

   const {entityTarget, amount, codeCurrency ,source,cardNumberTarget} = route.params
      
    const [payQr, { isSuccess, status }] = usePayQrMutation();
     
    const {
        handleSubmit,
        control,
        setFocus,
        formState: { isSubmitting, isValid, isDirty },
      } = useForm({
        defaultValues: {
            entityTarget:`${entityTarget}`,
            amount:`${amount}`,
            codeCurrency: `${codeCurrency}`
        },
      });

      const onTransfer = async (data: any) => {
        const payQrData = {
            source: source,
            target: cardNumberTarget,
            amount: amount
        };
        await payQr(payQrData)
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
          text1: "Éxito",
          text2: ` Transferencia realizada `,
        });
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
          <View style={styles.card}>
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
              <View><Text style={{fontSize:16,fontFamily:'Poppins-Medium'}}>Entidad que solicita el pago</Text></View>
              <TextInputController
                controller={{
                  name: "entityTarget",
                 
                  control: control as any,
                }}
                style={styles.newInput}
               // placeholder="cuenta remitente"
                dense
                disabled
                textColor= '#000'
                autoCapitalize={"none"}
                returnKeyType="next"
              
              />
              <View><Text style={{fontSize:16, fontFamily:'Poppins-Medium'}}>Monto a pagar</Text></View>
               <TextInputController
                controller={{
                  name: "amount",
                 
                  control: control as any,
                }}
                style={styles.input}
                
                dense
                disabled
                textColor= '#000'
                autoCapitalize={"none"}
                returnKeyType="next"
               
              />
              <View><Text style={{fontSize:16,fontFamily:'Poppins-Medium'}}>Moneda de la operación</Text></View>
              <TextInputController
                controller={{
                  name: "codeCurrency",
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
                disabled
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
    card: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 20,
      width: width * 0.8,
     marginHorizontal: 'auto',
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
      
    
      width: width * 0.7,
      justifyContent:'center',
      marginHorizontal:'6%'
    },
})
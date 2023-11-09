import React, { useState } from 'react'
import {View , Text ,StyleSheet, Image} from 'react-native'
import { TextInput } from 'react-native-paper'
import { palette } from '../theme/colors'
import TextInputController from '../components/atoms/formControls/TextInputController'
import { useForm } from 'react-hook-form'
import { Ionicons } from '@expo/vector-icons'

export const SettingsScreen = () => {

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = () =>{
    console.log('ksla')
  }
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
  })
  return (
   <View>
     
     <View style={{marginTop:30}}>
      <Text style={styles.text}>Emitida: -- Tecopos</Text>
      <Text style={styles.text}>Fecha de Creada: -- 09 de octubre de 2023</Text>
      <Text style={styles.text}>Fecha de Vencimiento: -- 10 de noviembre de 2030</Text>
     </View>
     <View style={{ marginVertical:100,marginHorizontal:40}}>
       <Text style={{fontSize:16, fontWeight:'500', marginLeft:10 }}>Import minimo</Text>
       <TextInputController
              controller={{
                name: "monto",
                rules: {
                  required: {
                    value: true,
                    message: "campo obligatorio",
                  },
                 

                },
                control: control as any,
              }}
              style={styles.input}
              placeholder= '300 '
              dense
              textColor={palette.secondary}
              autoCapitalize={"none"}
              keyboardType="numeric"
              
              returnKeyType="next"
              
              right={
                <Image source={require('../assets/logo.png')}/>
              }
            />
             <Text style={{fontSize:16, fontWeight:'500', marginLeft:10}}>Pin de Seguridad</Text>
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
   </View>
  )
}
const styles = StyleSheet.create({
  text:{
    fontSize:16,
    fontWeight:'bold',
    marginHorizontal:20,
  },
  input: {
    width: '100%',
    height:28,
    backgroundColor: palette.white,
    borderColor: palette.icons,
    borderRadius: 100,
    borderWidth:2,
    paddingLeft:20,
    paddingVertical:5,
    marginVertical:7,
  }
})
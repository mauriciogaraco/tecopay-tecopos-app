import React from 'react'
import { View , Text, StyleSheet, Dimensions} from 'react-native'
import FocusAwareStatusBar from '../../components/atoms/FocusAwareStatusBar'
import { HomeParamList } from '../../Navigator/types';
import { StackScreenProps } from '@react-navigation/stack';

import moment from 'moment'
import { Fontisto } from '@expo/vector-icons';
import Icon from 'react-native-paper/lib/typescript/components/Icon';
import { IconButton } from 'react-native-paper';

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

interface DetailsOperationProps
  extends StackScreenProps<HomeParamList, "DetailsOperations"> {}


export const DetailsOperations = ({route}:DetailsOperationProps) => {

  const {accountOpe,amountOpe,descriptionOpe,dateOpe,typeOpe ,entity} = route.params

  return (
    <View>
         <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />{/*
    <View style={{marginHorizontal:10}}>
        <View >
            <Text style={{}}> Aceptada</Text>
        </View>
       <Text style={styles.Text}>Tipo de Operacion: {typeOpe} </Text>
       <Text style={styles.Text}>Descripción: {descriptionOpe}</Text>
       <Text style={styles.Text}>Monto :   {amountOpe} </Text>
       <Text style={styles.Text}>Fecha: {moment(dateOpe).format("DD-MMM-YYYY-HH:mm")}</Text>
       <Text style={styles.Text}>Realizada por :    </Text>
       <Text style={styles.Text}>Operacion :   {amountOpe} </Text>
  </View>*/}
   <View style={styles.card}>
      <View style={styles.cardHeader}>
        {typeOpe === 'CREDIT' ?   
        <Text style={styles.tipoOperacion}><Fontisto name='arrow-return-right' color={'#CC0000'} size={24}
        /> Envío</Text>:<Text style={styles.tipoOperacion}>
            <Fontisto name='arrow-return-left' color={'#00CC66'} size={24}/>  Recibo</Text>}
         
            <Text style={styles.Text}>Realizado por:    {entity} </Text>
            <View style={{width:'100%', backgroundColor:'#7f7c7c', height:2 , marginVertical:10}}></View>
            <Text style={styles.Text}>Eviado por:    No especificado,  el  {moment(dateOpe).format("DD [de] MMM [de] YYYY [a las] HH:mm")}</Text>
            <View style={{width:'100%', backgroundColor:'#7f7c7c', height:2}}></View>
      </View>
      <View style={styles.cardBody}>
    {/*   <Text style={styles.bodyCard}>${amountOpe}</Text> */}
        <Text style={styles.Text}>Tipo de operación:    {typeOpe} </Text>
        <Text style={styles.Text}>Fecha:       {moment(dateOpe).format("DD-MMM-YYYY-HH:mm")}</Text>
        <Text style={styles.Text}>Monto :       {amountOpe} </Text>
        <Text style={styles.Text}>Descripción :   {descriptionOpe} </Text>
      </View>
    </View>
    </View>
  )
}
const styles = StyleSheet.create({
Text:{
    fontFamily:'Poppins-Medium',
    fontSize:18
},
card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width:'90%',
    marginHorizontal:20,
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
  cardHeader: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  tipoOperacion: {
    fontSize: 18,
 
    fontFamily:'Poppins-Bold'
  },
  fecha: {
    fontSize: 16,
  },
  cardBody: {},
  bodyCard: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

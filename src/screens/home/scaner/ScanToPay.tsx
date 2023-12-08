import React, { useState, useEffect } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View ,} from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Camera } from 'expo-camera';
import { StackScreenProps } from '@react-navigation/stack';
import { HomeParamList } from '../../../Navigator/types';
import { Button } from 'react-native-paper';
import { palette } from '../../../theme/colors';
import FocusAwareStatusBar from '../../../components/atoms/FocusAwareStatusBar';

interface ScanToPayProps
  extends StackScreenProps<HomeParamList, "ScanToPay"> {}

  const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;



interface QrData  {
  amount: number | string
  codeCurrency: string
  cardNumberTarget: number | string,
  entityTarget: string
  reference: number | string
  sucessUR: string
  failURL: string
}
interface ArgQr {
  data: QrData 
}

export default function ScanToPay({navigation, route}:ScanToPayProps) {
  const [hasPermission, setHasPermission] = useState<null | boolean>(null);
  const [scanned, setScanned] = useState(false);

   const {code} = route.params

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({  data:card }:ArgQr | any) => {
    setScanned(true);
   const newData = JSON.parse(card);
   
   navigation.navigate('FormToPayScreen',{
    amount: newData.amount,
    codeCurrency: newData.codeCurrency,
    cardNumberTarget: newData.cardNumberTarget,
    entityTarget: newData.entityTarget,
    reference: newData.reference,
    sucessUR: newData.sucessUR,
    failURL: newData.failURL,
    source: code 
   });
  };

  const renderCamera = () => {
    return (
      <View>
          <FocusAwareStatusBar
        barStyle={"dark-content"}
        backgroundColor="#ffffff"
        translucent={false}
      />
      <View style={styles.cameraContainer}>
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={styles.camera}
        />
     
      </View>
      </View>
    );
  };

  if (hasPermission === null) {
    return <View />;
  }

  if (hasPermission === false) {
    navigation.pop()
  }

  return (
    <View style={styles.container}>
      <View>
      
      <Button
                style={{marginVertical:20, marginHorizontal:10, }}
                mode="contained"
                buttonColor={palette.white}
                rippleColor={palette.datesFilter}
                
                textColor= '#3c3838'
                loading={!scanned}
               
                labelStyle={{
                  fontSize: 15,
                  fontFamily:'Poppins-Medium'
                }}
              >
                {!scanned ? "Escaneando el código QR    " : "Código escaneado"}
              </Button>
      </View>
      
 
      {renderCamera()}
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 16,
    marginBottom: 40,
  },
  cameraContainer: {
    width: width * 1.20,
    aspectRatio: 1,
    overflow: 'hidden',
    borderRadius: 10,
    marginBottom: 40,
  },
  camera: {
    flex: 1,
  },
 
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
     textAlign:'center'
  },
  button: {
    backgroundColor: 'blue',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    justifyContent:'center'
  },
});
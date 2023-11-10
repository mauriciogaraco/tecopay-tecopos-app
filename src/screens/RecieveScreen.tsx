import React from 'react'
import {View , Text, Image} from 'react-native'
export const RecieveScreen = () => {
  return (
   <View>
     <Text style={{fontSize:30, fontWeight:'bold', textAlign:'center',marginTop:50}}>Generar Còdigo QR</Text>
      <View style={{alignItems:'center', marginTop:50}}>
         <Image 
         source={require('../assets/kisspng-qr-code-barcode-scanners-image-scanner-qr-codea4-5af2f1843bffd1.5776851615258709802458.jpg')}
          style={{width:300, height:300}}/>
      </View>
   </View>
  )
}

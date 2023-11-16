import React from 'react'
import { View , Text, StyleSheet, Image} from 'react-native'

export const PlaceHolderCard = () => {
  return (
    <View>
        <Text style={styles.text}>No Hay Tarjetas Asociadas </Text>
        <Image source={require('../../../assets/20945314.jpg')} style={{width:'100%', height:220, marginTop:30}}/>
    </View>
  )
}
const styles = StyleSheet.create({
text :{
fontWeight:'500',
textAlign:'center',
fontSize:24,
marginHorizontal:5,
justifyContent:'center',
alignItems:'center',
marginTop:60
}
})
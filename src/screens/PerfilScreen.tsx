import React, { useEffect, useState } from 'react'
import { Text, View , StyleSheet, Image, Pressable} from 'react-native'
import { palette } from '../theme/colors'
import { useLogoutMutation } from '../store/api/authApi';
import RenderItemNavList from '../components/atoms/RenderItemNavList';

import { useAppSelector } from '../store/hooks';
import { selectCurrentUser } from '../store/slices/sessionSlice';
import { NavigationProp } from '@react-navigation/native';
import FocusAwareStatusBar from '../components/atoms/FocusAwareStatusBar';
import { white } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';
import Icon from 'react-native-paper/lib/typescript/components/Icon';
import { Fontisto } from '@expo/vector-icons';
import MySkeleton from '../components/atoms/skeletons/MySkeleton';


type PerfilScreenProps = {
  navigation : NavigationProp<any>
}

export const PerfilScreen = ({navigation}:PerfilScreenProps) => {
const [carga, setcarga] = useState(true)

 /* useEffect(() => {
    const timer = setTimeout(()=>{
      setcarga(true)
    },1500)
  
    return () => {
      clearTimeout(timer);
      setcarga(false)
    }
  })*/

  const [logout, { isLoading }] = useLogoutMutation();
  const user = useAppSelector(selectCurrentUser);

const handelHomePress = () => {
  navigation.navigate('ProtectedScreen');
}
 /*
if(carga){
  return <MySkeleton/>
}*/
  return (
  
    
    
    <View>
     
       <FocusAwareStatusBar
      barStyle={"dark-content"}
      backgroundColor='#023E88'
      translucent={false}
    />
       <View style={{backgroundColor:palette.primary , width:'100%', height:400}}>
        <Pressable onPress={handelHomePress}> 
        <View style={{flexDirection:'row', marginLeft:10}}>
        <Fontisto name="arrow-left" size={30} color="#fff" />
        <Text style={{color:'white', margin:10, fontSize:20}}>Back </Text>
        </View>
        <Image source={require('../assets/right-arrow.svg')} style={{width:20, height:20, borderRadius:100, tintColor:'white'}}/>
        </Pressable>
       <View style={styles.avatarContainer}>
        <Image source={require('../assets/images/default.jpeg')} style={{width:200, height:200, borderRadius:100}}/>
        <Text style={styles.username}>{user?.email}</Text>
        <Text style={styles.subTitle}>Propietario de negocio</Text>
      </View>
       </View>
       <View>
       <RenderItemNavList
        text="Cerrar Sesión"
        onPress={() => logout()}
        icon={"sign-out-alt"}
      />
      <RenderItemNavList
        text="User"
        onPress={() => console.log(user?.email)}
        icon={"sign-out-alt"}
      />
       </View>
   </View>
  )
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontWeight: "500",
    marginLeft: 30,
    marginVertical: 5,
  },
  avatarContainer: {
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    marginBottom: 20,
    padding: 10,
  },
  avatar: {
    height: 100,
    backgroundColor: palette.primary,
    borderRadius: 100,
    width: 100,
    alignSelf: "center",
  },
  username: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },
  subTitle: {
    // marginTop: 10,
    textAlign: "center",
    fontSize: 15,
    color: palette.icons,
  },
});
/*



*/
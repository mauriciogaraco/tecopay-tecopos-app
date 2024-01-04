import { Fontisto } from '@expo/vector-icons';
import React, { useState } from 'react';
import { View, Image, StyleSheet,Text , Pressable, Dimensions,Modal} from 'react-native';
import { Button, } from 'react-native-paper';
import { palette } from '../../theme/colors';

interface Props {
  cardNumber?: string;
  cardAmount?: string | number;
  expirationDate?: string;
  cardImage?: any;
  onPress?: () => void
}

const width = Dimensions.get("window").width;
const height = Dimensions.get("window").height;

export const BankCard: React.FC<Props> = ({ cardNumber, cardAmount, expirationDate, cardImage, onPress }) => {

    const [modalVisible, setModalVisible] = useState(false);
    
  return (
    <View style={styles.cardContainer}>
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Image source={cardImage} style={styles.cardImage} />
        <Text style={{color:'white' ,marginTop:'2%', marginLeft:'6%', fontFamily:'Poppins-Medium', fontSize:16}}>Ptos</Text>
        <View style={styles.cardDetails}>
            <View style={{flexDirection:'row', justifyContent:'space-between'}}>

               <View style={{marginLeft:'-22%',marginTop:'10%'}}>
                   <Text style={styles.cardAmount}>{cardAmount}</Text>
                  <Text style={styles.cardNumber}>{cardNumber}</Text>
                </View>

              <View style={{flexDirection:'row', marginLeft:60}}>
                 <Text style={styles.expirationDate}>{expirationDate}</Text>
                 <Button
            style={{width:80,height:50,marginTop:-8}}
            mode="contained"
            buttonColor={'transparent'}
            rippleColor={'transparent'}
            onPress={()=> setModalVisible(true)}
            
          
            
          ><Text style={{color:'#fff',fontSize:30}}>...</Text>
     
          </Button> 
     
              </View>

          </View> 
        </View>
      </View>
    </Pressable>
    <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
          
            <View style={styles.blueView} >
               <View style={{justifyContent:'space-between',flexDirection:'row',  marginTop:6}}>
                 <Text style={{color:'white',
                     justifyContent:'center',
                    textAlign:'center',
                    margin:6,
                    marginLeft:14,
                   fontSize:20,
                   fontFamily:'Poppins-Medium'}}>Estado de la tarjeta</Text>
                <Button
               rippleColor={palette.primary}
               onPress={()=> setModalVisible(false)}>
                <Text><Fontisto name="close" size={20} color={'#fff'}/></Text>
                </Button> 
            </View>
            </View>
            <View style={{ marginRight:28, marginVertical:10, padding:12 }}>
               <View >
                 <Text style={{
                 fontFamily:'Poppins-Medium',
                 fontSize:15
                 }}>Nombre del titular:<Text style={{fontFamily:'Poppins-Light'}}>{"   "}Luis Pèrez Perez</Text>
                     </Text>
               </View>
               <View >
                 <Text style={{
                 fontFamily:'Poppins-Medium',
                 fontSize:15
                 }}>Fecha de Solicitud:<Text style={{fontFamily:'Poppins-Light'}}>{"   "}22-12-23</Text>
                     </Text>
               </View>
               <View >
                 <Text style={{
                 fontFamily:'Poppins-Medium',
                 fontSize:15,
                 }}>Estado:<Text style={{fontFamily:'Poppins-Medium', color:'#0e62a5'}}>{"   "}Solicitada</Text>
                     </Text>
               </View>
            </View>  
          </View>
        </View>
      </Modal>

  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    width: width *0.9,
    borderRadius:10,
    
    alignItems: 'center',
    elevation: 5,
  },
  modalText: {
    marginBottom: 20,
  },
  blueView: {
    width: '100%',
    height: 50,
    borderTopLeftRadius:10,
    borderTopRightRadius:10,
    backgroundColor: palette.primary,
    
  },
  cardContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    flex:1
  },
  card: {
    width: '90%',
    height: 200,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
  },
  cardDetails: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    color:'white'
  },
  cardAmount: {
    fontSize: 30,
    fontFamily:'Poppins-Bold',
    marginBottom: 10,
    color:'white',
  },
  expirationDate: {
    fontSize: 14,
    color:'white'
  },
});

export default BankCard;

import React from 'react';
import { View, Image, StyleSheet,Text , Pressable} from 'react-native';

interface Props {
  cardNumber: string;
  cardAmount: string | number;
  expirationDate: string;
  cardImage: any;
  onPress: () => void
}

const BankCard: React.FC<Props> = ({ cardNumber, cardAmount, expirationDate, cardImage, onPress }) => {
    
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

              <View style={{}}>
                 <Text style={styles.expirationDate}>{expirationDate}</Text>
              </View>

          </View> 
        </View>
      </View>
    </Pressable>
  </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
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

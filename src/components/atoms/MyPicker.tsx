import React, { useContext, useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  Platform,
  Modal,
  TouchableOpacity,
  FlatList,
  Image,
  //   TextInput,
  ViewStyle,
  StyleProp,
} from "react-native";
import { Fontisto, Ionicons } from "@expo/vector-icons";

import {
  ActivityIndicator,
  Button,
  RadioButton,
  Searchbar,
  TextInput,
} from "react-native-paper";

import { globals } from "../../theme/styles/global";
import Layout from "../../utils/Layout";
import {  palette } from "../../theme/colors";
import { ThemeContext } from "../../Context/theme/ThemeContext";

export interface PickerItem {
  label: string;
  value: string;
}

export interface MyPickerProps {
  label: string;
  data: any;
  value: any;
  onChangeValue: Function;

  icon?: any;
  isLoading?: boolean;
  isSearchable?: boolean;
  size?: "large" | "small";
  error?: any;
  refChild?: any;
  titleInModal?: string;
  notFoundText?: string

  actionAtSelected?: Function;
  disabled?: boolean;
  inputStyle?: StyleProp<ViewStyle>;
}

export const MyPicker = ({
  icon,
  label,
  data,
  value,
  onChangeValue,
  isLoading,
  isSearchable = true,
  error,
  refChild,
  actionAtSelected,
  disabled,
  titleInModal,
  inputStyle,
  notFoundText
}: MyPickerProps) => {
  const { theme } = useContext(ThemeContext);

  //Modal
  const [visible, setVisible] = useState(false);
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  //Search bar




  //Content
  const [dataStore, setDataStore] = useState([]);
  useEffect(() => {
    setDataStore(data);
  }, [data]);

  

  const onCheckedValue = (itemValue: string) => {
    onChangeValue(itemValue);
    hideModal();
  };

  const renderItem = ({ item }: { item: PickerItem }) => (
    
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingEnd: 25,
      }}
    >
      <View style={{width:45,
         height:45, borderWidth:2,borderRadius:100, borderColor:'#c1c1c1', 
         marginVertical:5,
         marginHorizontal:10}}>
        { item.label === "Aceña"?
          <Image source={require(`../../../assets/images/aceñaLogo.jpeg`)}
          style={{width:40, height:40, borderRadius:100}}/>
          :  <Image source={require(`../../../assets/images/Tecopos.png`)}
          style={{width:40, height:40, borderRadius:100}}/>
        }
        
      </View>
      <RadioButton
        value={item.value}
        color={palette.primary}
        uncheckedColor={palette.primary}
        status={value === item.value ? "checked" : "unchecked"}
        onPress={() => {
          onCheckedValue(item.value);
          actionAtSelected && actionAtSelected();
        }}
      />
      <TouchableOpacity
        onPress={() => {
          onCheckedValue(item.value);
          actionAtSelected && actionAtSelected();
        }}
      >
        <Text
        style={{
          fontSize:16, fontFamily:'Poppins-Medium'
        }}
        // style={[
        //     value === item.value
        //         ? globals.h6Medium
        //         : globals.h6Light,
        // ]}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View
      style={{
        flexDirection: "row",
        width: "100%",
      }}
    >
      <View style={{ width: "100%", alignItems: "center" }}>
        {/* Visual component */}
        <TouchableOpacity
          activeOpacity={disabled ? 1 : 0.6}
          onPress={disabled ? () => {} : showModal}
          style={{ width: "100%", alignItems: "center" }}
        >
          {/* <View
            style={[
              visible
                ? { borderColor: theme.colors.primary }
                : { borderColor: colors.grey },
              styles.input,
              inputStyle,
            ]}
          > */}
          {/* <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginHorizontal: 16,
              marginVertical: 6.9,
            }}
          >
            {icon && (
              <Ionicons
                name={icon}
                size={23}
                style={[
                  {
                    marginEnd: 5,
                  },
                  disabled && { opacity: 0.4 },
                ]}
              />
            )} */}
          <TextInput
            placeholder={label}
            outlineStyle={{
              borderRadius: 10,
              backgroundColor: palette.white,
              height:50,
            }}
            placeholderTextColor={palette.icons}
            mode="outlined"
            outlineColor={palette.icons}
            activeOutlineColor={palette.primary}
            contentStyle={{ fontWeight: "600", fontSize: 15 }}
            autoCapitalize="none"
            style={{
              borderColor: palette.icons,
              fontSize: 15,
              fontWeight: "300",
              width: "100%",
              marginBottom: 5,
            }}
            value={
              (value &&
                data?.find((item: any) => item.value === value)?.label) ?? {
                label,
              }
            }
            onFocus={showModal}
            onBlur={hideModal}
            editable={false}
            ref={refChild}
            
            right={
              <TextInput.Icon
                onPress={disabled ? () => {} : showModal}
                color={palette.primary}
                rippleColor={palette.white}
                icon={() =>
                  isLoading ? (
                    <ActivityIndicator color={palette.icons} />
                  ) : (
                    <Ionicons
                      name="chevron-down-outline"
                      size={23}
                      style={[disabled && { opacity: 0.4 }]}
                      color={'#c1c1c1'}
                    />
                  )
                }
              />
            }
            left={
              <TextInput.Icon
                onPress={disabled ? () => {} : showModal}
                color={palette.primary}
                rippleColor={palette.white}
                icon={() =>
                  isLoading ? (
                    <ActivityIndicator color={palette.icons} />
                  ) : (
                    <Ionicons
                      name={label==='Selecciona negocio'?   "location-sharp":"card-outline"}
                      size={23}
                      style={[disabled && { opacity: 0.4 }]}
                      color={'#c1c1c1'}
                    />
                  )
                }
              />
            }
          />
          {/* {error && (
              <Ionicons
                name="alert-circle-outline"
                size={23}
                // color={theme.error}
              />
            )}
            <Ionicons
              name="chevron-down-outline"
              size={23}
              style={[disabled && { opacity: 0.4 }]}
              color={palette.circularProgressBar}
            />
          </View> */}
          {/* </View> */}
        </TouchableOpacity>
        {!!error && (
          <Text
            style={[
              {
                // color: theme.error,
                marginStart: 5,
                alignSelf: "flex-start",
              },
            ]}
          >
            {error}
          </Text>
        )}

        {/* TODO: Pending to do */}
        {/* {isLoading && <ActivityIndicator />} */}

        {/* Modal component */}
        <Modal
          visible={visible}
          onDismiss={hideModal}
          onRequestClose={hideModal}
          transparent={true}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0, 0, 0, 0.65)",
            }}
          >
            <View
              style={{
               
                // paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: "white",
                height: Layout.window.height * 0.75,
                width: Layout.window.width * 0.9,
              }}
            >
            <View style={{
                width: Layout.window.width * 0.9,
                height:50,
                backgroundColor: palette.primary,
                borderTopLeftRadius: 10,
                borderTopRightRadius: 10,
            }
          }>
            <View style={{justifyContent:'space-between',flexDirection:'row',  marginTop:6}}>
              <Text style={{color:'white',
              justifyContent:'center',
              textAlign:'center',
               margin:6,
               marginLeft:14,
               fontSize:20,
                fontFamily:'Poppins-Medium'}}>Negocios</Text>
               <Button
               rippleColor={palette.primary}
               onPress={hideModal}>
                <Text><Fontisto name="close" size={20} color={'#fff'}/></Text>
                </Button> 
            </View>

            </View>  
              <View style={{padding:16}}>
           
              <Text style={{fontFamily:'Poppins-Medium',
               fontSize:14}}>Seleccione el negocio donde desea solicitar su tarjeta :</Text>

              

              {/* Content */}
              {data.length === 0 ? (
                <View
                  style={{
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      marginHorizontal: 50,
                    }}
                  >
                    <Text style={styles.title}>
                      {notFoundText || ''}
                    </Text>
                  </View>
                </View>
              ) :  dataStore.length === 0 ? (
                <View
                  style={{
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      justifyContent: "center",
                      alignItems: "center",
                      marginHorizontal: 50,
                    }}
                  >
                    <Text style={styles.title}>
                      No hay resultados que mostrar
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={{ }}>
                 
                  <FlatList
                    data={dataStore}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.value}
                  />
                 
                 
                </View>
              )}
            </View>
            </View> 
          </View>
        </Modal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(0,0,0,0.1)",
    marginStart: 45,
    marginVertical: Platform.OS === "ios" ? 15 : 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 55,
    marginTop: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  address: {
    fontSize: 18,
    width: "100%",
    paddingEnd: 10,
  },
  textBackground: {
    backgroundColor: "#F3F1F3",
    height: 40,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 16,
    marginTop: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 18,
  },
  title: {
    marginVertical: 16,
    fontSize: 16,
    opacity: 0.9,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    width: "100%",
    marginVertical: 8,
    borderWidth: 1,
    borderRadius: 10,
  },
});

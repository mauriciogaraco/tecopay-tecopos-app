/*import React from 'react';
import { View, StyleSheet, ToastAndroid, Button } from "react-native";
import Constants from "expo-constants";



export  const ToastMessage =() => {
    const showToast = () => {
        ToastAndroid.show("Hello World", ToastAndroid.SHORT);
      };
      
      const showToastWithGravity = () => {
        ToastAndroid.showWithGravity(
          "Hello World",
          ToastAndroid.SHORT,
          ToastAndroid.CENTER
        );
      };
      
      const showToastWithGravityAndOffset = () => {
        ToastAndroid.showWithGravityAndOffset(
          "A wild toast appeared!",
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      };
  return (
    <View style={styles.container}>
      <Button title="Toggle Toast" onPress={() => showToast()} />
      <Button
        title="Toggle Toast With Gravity"
        onPress={() => showToastWithGravity()}
      />
      <Button
        title="Toggle Toast With Gravity & Offset"
        onPress={() => showToastWithGravityAndOffset()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingTop: Constants.statusBarHeight,
    backgroundColor: "#ecf0f1",
    padding: 8
  },
});*/
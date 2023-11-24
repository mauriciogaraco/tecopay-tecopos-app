//import { BarCodeScanner } from "expo-barcode-scanner";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function ScanerScreen() {

const [hasPermission, setHasPermission] = useState<null | boolean>(null);
/*
const askCameraPermission = async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    console.log(status)
    if (status === "granted") {
      setHasPermission(true);
    }
  };

useEffect(() => {
    askCameraPermission();
  }, []);*/


  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
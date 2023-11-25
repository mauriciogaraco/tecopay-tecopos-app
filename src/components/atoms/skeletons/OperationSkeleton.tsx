import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Divider } from "react-native-paper";
import { skeletonsColors } from "../../../theme/colors";
import { Skeleton } from "moti/skeleton";
import { globals } from "../../../theme/styles/global";

export default function OperationSkeleton() {
  return (
    <View style={[globals.container, { padding: 10 }]}>
      
      <View style={styles.itemContainer}>
            <View style={{marginTop:50}}>
            <Skeleton
              height={25}
              width={'55%'}
             
              colorMode="light"
              colors={skeletonsColors}
            />
            </View>
            <View style={[styles.row, { justifyContent: "space-between",marginTop:50 }]}>
            <Skeleton
              height={50}
              width={50}
              radius={"round"}
              colorMode="light"
              colors={skeletonsColors}
            />
              <Skeleton
              height={50}
              width={50}
              radius={"round"}
              colorMode="light"
              colors={skeletonsColors}
            />
              <Skeleton
              height={50}
              width={50}
              radius={"round"}
              colorMode="light"
              colors={skeletonsColors}
            />
               <Skeleton
              height={50}
              width={50}
              radius={"round"}
              colorMode="light"
              colors={skeletonsColors}
            />
            </View>
        
        <View style={{height:100, width: "95%",}}>

        </View>
        <Divider/>
     <View style={{marginBottom:30}}></View>
      {Array.from({ length: 3}).map((_, index) => {
          return (
            <View key={index}>
            <View style={[styles.column, { justifyContent: "space-between" }]} >
            <Skeleton
              height={40}
              width={40}
              radius={"round"}
              colorMode="light"
              colors={skeletonsColors}
            />
             <View style={{marginTop:20}}> 
             <Skeleton
              height={16}
              width={60}
        
              colorMode="light"
              colors={skeletonsColors}
            />
            </View>
          </View>
          <Divider />
          </View>
          );
        })}

      
 
      

      

      
      </View>
      <View
        style={{
          // width: "100%",
          flex: 1,
          flexShrink: 1,
          // backgroundColor: "aliceblue",
          // marginVertical: 10,
          marginBottom: 5,
          // paddingHorizontal: 10,
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
       
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    width: "95%",
    minHeight: 200,
    justifyContent: "space-evenly",
    flexDirection: "column",
    margin: 8,
    padding: 5,
    backgroundColor: "#fff",
    elevation: 1,
    borderRadius: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  column:{
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginVertical: 10,
  }
});

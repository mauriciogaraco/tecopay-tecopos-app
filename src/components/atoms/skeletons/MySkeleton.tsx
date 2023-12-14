import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Divider } from "react-native-paper";
import { skeletonsColors } from "../../../theme/colors";
import { Skeleton } from "moti/skeleton";
import { globals } from "../../../theme/styles/global";

export default function DispatchDetailsSkeleton() {
  return (
    <View style={[globals.container, { padding: 10 }]}>
      <View style={styles.itemContainer}>
        <View style={[styles.row, { justifyContent: "flex-start", marginVertical:15 }]}>
          <View>
          <Skeleton
            height={50}
            width={50}
            radius={"round"}
            colorMode="light"
            colors={skeletonsColors}
          />
          
          </View>
          <View style={{justifyContent:'space-evenly' , marginLeft:10}}>
           <Skeleton
            height={12}
            width={90}
            radius={"round"}
            colorMode="light"
            colors={skeletonsColors}
          />
          <Skeleton
          height={15}
          width={120}
          radius={"round"}
          colorMode="light"
          colors={skeletonsColors}
        />
          </View>
          <View style={{ width: 10 }} />
        {/*  <Skeleton
            height={50}
            width={50}
            radius={"round"}
            colorMode="light"
            colors={skeletonsColors}
          /> */}
        </View>

        <Divider />
        <View style={{height:60}}></View>
        <View style={{  paddingHorizontal: 10,marginBottom:40}}>
        
          <Skeleton
            height={20}
            width={200}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>
         <View style={{marginTop:20}}></View>
        {Array.from({ length: 3}).map((_, index) => {
          return (
            <View style={{flexDirection:'column',marginVertical:10, justifyContent:'center', alignItems:'center'}} key={index}>
           
              <Skeleton
                height={150}
                width={'90%'}
                colorMode="light"
                colors={skeletonsColors}
              />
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
});

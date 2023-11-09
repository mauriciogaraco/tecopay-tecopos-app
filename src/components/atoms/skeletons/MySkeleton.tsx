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
        <View style={[styles.row, { justifyContent: "flex-end" }]}>
          <Skeleton
            height={28}
            width={90}
            radius={"round"}
            colorMode="light"
            colors={skeletonsColors}
          />
          <View style={{ width: 10 }} />
          <Skeleton
            height={28}
            width={90}
            radius={"round"}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>

        <Divider />

        <View style={styles.row}>
          <Skeleton
            height={20}
            width={250}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>
        <View style={styles.row}>
          <Skeleton
            height={20}
            width={250}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>
        <Divider />
        <View style={styles.row}>
          <Skeleton
            height={20}
            width={"100%"}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>

        <Divider />
        <View style={styles.row}>
          <Skeleton
            height={25}
            width={150}
            colorMode="light"
            colors={skeletonsColors}
          />
        </View>
        <Divider />

        {Array.from({ length: 4 }).map((_, index) => {
          return (
            <View style={styles.row} key={index}>
              <Skeleton
                height={28}
                width={100}
                colorMode="light"
                colors={skeletonsColors}
              />
              <Skeleton
                height={28}
                width={50}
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
        <Skeleton
          width={200}
          height={40}
          radius={"round"}
          colorMode="light"
          colors={skeletonsColors}
        />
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
    paddingHorizontal: 5,
    marginVertical: 5,
  },
});

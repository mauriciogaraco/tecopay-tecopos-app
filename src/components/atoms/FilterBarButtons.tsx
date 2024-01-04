import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { palette } from "../../theme/colors";

export interface FilterBarButtonProps {
  label?: string;
  isSelected: boolean;
  onPress: () => void;
}

export function FilterBarButtons(props: FilterBarButtonProps) {
  const { label, isSelected, onPress } = props;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View
        style={[isSelected ? styles.selected : styles.NotSelected]}
      >
        <Text style={[styles.text, isSelected ? styles.selectedItem : {}]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 42, minWidth:'20%' },
  selected: {
    backgroundColor: palette.primary,
    
    width: "90%",
    borderRadius: 50,
    paddingHorizontal: 10,
     justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
  },
  NotSelected: {
    
    width: "100%",
    borderRadius: 50,
    paddingHorizontal: 10,
     justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
  },
  selectedItem: {
    color: palette.white,
    fontFamily:'Poppins-Medium'
  },
  text: {
    fontSize: 14,
    color: palette.darkGray,
    fontFamily:'Poppins-Medium',
    // width: "auto",
    flexShrink: 1,
  },
});

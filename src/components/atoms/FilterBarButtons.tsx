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
        style={[isSelected ? styles.selected : { padding: 5, flexShrink: 1 }]}
      >
        <Text style={[styles.text, isSelected ? styles.selectedItem : {}]}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 30 },
  selected: {
    backgroundColor: palette.primary,
    paddingVertical: 5,
    width: "100%",
    borderRadius: 50,
    paddingHorizontal: 10,
    // justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
  },
  selectedItem: {
    color: palette.white,
    fontWeight: "700",
  },
  text: {
    fontSize: 16,
    color: palette.darkGray,
    fontWeight: "400",
    // width: "auto",
    flexShrink: 1,
  },
});

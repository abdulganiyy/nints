import React from "react";
import { View, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { colors } from "../constants/theme";

interface Option {
  label: string;
  value: string;
}

interface Props {
  value: string;
  options: Option[];
  placeholder: string;
  onChange: (value: string) => void;
}

export function ServicePicker({
  value,
  options,
  placeholder,
  onChange,
}: Props) {
  return (
    <View style={styles.container}>
      <Picker
        selectedValue={value}
        onValueChange={onChange}
        style={styles.picker}
      >
        <Picker.Item label={placeholder} value="" />

        {options.map((option) => (
          <Picker.Item
            key={option.value}
            label={option.label}
            value={option.value}
          />
        ))}
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    backgroundColor: colors.surface,
    overflow: "hidden",
  },
  picker: {
    height: 54,
    color: colors.ink,
  },
});
import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

const UseTypeSelector = () => {
  const [selected, setSelected] = useState("");
  const options = ["Agent", "Builder", "Owner"];

  return (
    <View style={styles.container}>
      {options.map((type) => (
        <TouchableOpacity
          key={type}
          style={styles.radioWrapper}
          onPress={() => setSelected(type)}
        >
          {/* Radio circle */}
          <View style={[styles.radioCircle, selected === type && styles.selectedCircle]}>
            {selected === type && <View style={styles.innerCircle} />}
          </View>

          {/* Label */}
          <Text style={styles.label}>{type}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between", // equal spacing
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
  },
  radioWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  selectedCircle: {
    borderColor: "orange",
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "orange",
  },
  label: {
    fontSize: 16,
    color: "#333",
  },
});

export default UseTypeSelector;

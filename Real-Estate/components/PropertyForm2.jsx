import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const PropertyForm2 = () => {
  const [bedrooms, setBedrooms] = useState(null);
  const [bathrooms, setBathrooms] = useState(null);
  const [balconies, setBalconies] = useState(null);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Property Feature & Price</Text>
        <View>
            <Text>Enter Total</Text>
        </View>
      {/* Selection Buttons */}
      <Text style={styles.label}>No. of Bedrooms*</Text>
      <View style={styles.optionRow}>
        {["1 Rk", "1 BHK", "2 BHK", "3 BHK", "More"].map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.option, bedrooms === item && styles.selected]}
            onPress={() => setBedrooms(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>No. of Bathrooms</Text>
      <View style={styles.optionRow}>
        {[1, 2, 3, 4, "More"].map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.option, bathrooms === item && styles.selected]}
            onPress={() => setBathrooms(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>No. of Balconies</Text>
      <View style={styles.optionRow}>
        {[1, 2, 3, 4, "More"].map((item, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.option, balconies === item && styles.selected]}
            onPress={() => setBalconies(item)}
          >
            <Text>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontWeight: "bold", fontSize: 16, marginBottom: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  input: {
    flex: 0.48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
  inputFull: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  label: { marginTop: 20, fontWeight: "500" },
  optionRow: { flexDirection: "row", marginTop: 8 },
  option: {
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    borderColor: "#ccc",
    marginRight: 10,
    marginBottom: 10,
  },

  selected: {
    borderColor: "orange",
    backgroundColor: "#ffe8d6",
  },
});

export default PropertyForm2;

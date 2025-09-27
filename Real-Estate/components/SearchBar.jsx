import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SearchBar = () => {
  return (
    <View style={styles.searchBar}>
      <Ionicons name="search" size={20} color="#999" />
      <TextInput
        style={styles.input}
        placeholder="Select locality for buy"
        placeholderTextColor="#999"
      />
      <TouchableOpacity>
        <Ionicons name="location-outline" size={20} color="#f60" />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  input: { flex: 1, padding: 8 },
});

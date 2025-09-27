import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";

const CustomHeader = ({ title = "Default Title", onMenuPress }) => {
  return (
    <View style={styles.header}>
      {/* Title */}
      <Text style={styles.headerTitle}>{title}</Text>

      {/* Right Icon (Menu) */}
      <TouchableOpacity onPress={onMenuPress}>
        <Feather name="menu" size={28} color="#000000ff" />
      </TouchableOpacity>
    </View>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  header: {
    height: 100,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 30,
  },
  headerTitle: {
    color: "#000",
    fontSize: 20,
    fontWeight: "bold",
  },
});

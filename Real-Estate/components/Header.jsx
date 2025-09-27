import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import React, { useState } from "react";
import Feather from "@expo/vector-icons/Feather";

const Header = () => {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.header}>
      {/* Title */}
      <Text style={styles.headerTitle}>RealEstateIndia</Text>

      {/* Menu Icon */}
      <TouchableOpacity onPress={() => setMenuVisible(true)}>
        <Feather name="menu" size={28} color="#000000ff" />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal
        transparent
        visible={menuVisible}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPressOut={() => setMenuVisible(false)}
        >
          <View style={styles.dropdown}>
            {/* Dashboard */}
            <TouchableOpacity style={styles.menuItem}>
              <Feather name="grid" size={18} color="#333" />
              <Text style={styles.menuText}>Dashboard</Text>
            </TouchableOpacity>

            {/* Properties */}
            <TouchableOpacity style={styles.menuItem}>
              <Feather name="home" size={18} color="#333" />
              <Text style={styles.menuText}>Properties</Text>
            </TouchableOpacity>

            {/* Enquiries */}
            <TouchableOpacity style={styles.menuItem}>
              <Feather name="mail" size={18} color="#333" />
              <Text style={styles.menuText}>Enquiries</Text>
            </TouchableOpacity>

            {/* Properties (again, if intentional) */}
            <TouchableOpacity style={styles.menuItem}>
              <Feather name="layers" size={18} color="#333" />
              <Text style={styles.menuText}>Properties</Text>
            </TouchableOpacity>

            {/* More */}
            <TouchableOpacity style={styles.menuItem}>
              <Feather name="more-horizontal" size={18} color="#333" />
              <Text style={styles.menuText}>More</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Header;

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
    zIndex: 100,
  },
  headerTitle: {
    color: "#000000ff",
    fontSize: 20,
    fontWeight: "bold",
  },
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  dropdown: {
    position: "absolute",
    top: 90,
    right: 16,
    backgroundColor: "#fff",
    width: 200,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 10,
    paddingVertical: 8,
    zIndex: 2000,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 10,
  },
  menuText: {
    fontSize: 16,
    color: "#333",
  },
});

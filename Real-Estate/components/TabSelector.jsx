import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, } from "@expo/vector-icons";

const tabs = [
  { key: "buy", label: "Buy", icon: "logo-usd" }, // Ionicons money icon
  { key: "rent", label: "Rent", icon: "key-outline" },
  { key: "projects", label: "Projects", icon: "grid-outline" },
  { key: "dealers", label: "Dealers", icon: "shield-checkmark-outline" },
];

const TabSelector = ({ activeTab, setActiveTab }) => {
  return (
    <View style={styles.tabs}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[styles.tab, activeTab === tab.key && styles.activeTab]}
          onPress={() => setActiveTab(tab.key)}
        >
          <View style={styles.iconWrapper}>
            <Ionicons
              name={tab.icon}
              size={20}
              color={activeTab === tab.key ? "#fff" : "#f60"}
            />
          </View>
          <Text
            style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default TabSelector;

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginHorizontal: 4,
    backgroundColor: "#fff",
  },
  activeTab: {
    backgroundColor: "#f60",
    borderColor: "#f60",
  },
  iconWrapper: {
    marginBottom: 4,
  },
  tabText: {
    fontSize: 12,
    color: "#333",
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "600",
  },
});

import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

import SearchBar from "../components/SearchBar";
import TabSelector from "../components/TabSelector";
import BuyList from "../components/BuyList";
import RentList from "../components/RentList";
import ProjectsList from "../components/ProjectList";
import DealersList from "../components/DealerList";
import Header from "@/components/Header";

const SearchScreen = () => {
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <View style={styles.container}>
      <Header title="Search Properties" />
      <SearchBar />

      <TabSelector activeTab={activeTab} setActiveTab={setActiveTab} />

      <Text style={styles.resultText}>
        {activeTab === "buy"
          ? "654 Residential plots for sale in Chennai"
          : activeTab === "rent"
          ? "1200 Houses for rent in Chennai"
          : activeTab === "projects"
          ? "450 Projects available in Chennai"
          : "300 Dealers found in Chennai"}
      </Text>

      {/* Render based on active tab */}
      {activeTab === "buy" && <BuyList />}
      {activeTab === "rent" && <RentList />}
      {activeTab === "projects" && <ProjectsList />}
      {activeTab === "dealers" && <DealersList />}
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffffff", padding: 12 },
  resultText: { fontSize: 14, marginBottom: 10, color: "#555" },
});

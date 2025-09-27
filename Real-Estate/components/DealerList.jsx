// components/DealersList.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";

const dealers = [
  {
    id: "1",
    name: "Ss Enterprises",
    address:
      "B-2 1304, Lak Everest, Shankar Dosa Road, Near Cement Company, Chennai",
    saleCount: 54,
    rentCount: 9,
    note: "If you need the guidance of property dealers in India, real estate realtors, commercial property.",
    logo: "https://images.pexels.com/photos/33728147/pexels-photo-33728147.jpeg",
  },
  {
    id: "2",
    name: "Metro Realty",
    address: "12/3, Mount Road, Near City Mall, Chennai",
    saleCount: 87,
    rentCount: 15,
    note: "Trusted by 500+ customers for property buying, selling, and rentals.",
    logo: "https://images.pexels.com/photos/33728147/pexels-photo-33728147.jpeg",
  },
  {
    id: "3",
    name: "Future Homes",
    address: "45 Green Park Avenue, Velachery, Chennai",
    saleCount: 120,
    rentCount: 42,
    note: "Specialists in luxury apartments and gated communities.",
    logo: "https://images.pexels.com/photos/33728147/pexels-photo-33728147.jpeg",
  },
  {
    id: "4",
    name: "Citywide Realtors",
    address: "No. 18, Anna Nagar East, Chennai",
    saleCount: 210,
    rentCount: 65,
    note: "Providing best property deals across Chennai metro.",
    logo: "https://images.pexels.com/photos/33728147/pexels-photo-33728147.jpeg",
  },
];

const DealerCard = ({ dealer }) => {
 // const [selectedTab, setSelectedTab] = useState("Sale");

  return (
    <View style={styles.card}>
      {/* Toggle Tabs */}
      

      {/* Dealer Info */}
      <View style={{ borderWidth:1, height:70, borderColor:"#ddd",borderRadius:12,padding:12, backgroundColor:"white" }}>
        <View style={styles.header}>
  <Image source={{ uri: dealer.logo }} style={styles.logo} />
  <View style={{ flex: 1 }}> 
    <Text style={styles.dealerName}>{dealer.name}</Text>
    <Text style={styles.address} numberOfLines={0}>
      {dealer.address}
    </Text>
  </View>
</View>


      </View>
      <Text style={styles.note}>{dealer.note}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.phoneButton}>
          <Text style={styles.phoneText}>Get Phone No</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.enquiryButton}>
          <Text style={styles.enquiryText}>Send Enquiry</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function DealersList() {
  return (
    <FlatList
      data={dealers}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <DealerCard dealer={item} />}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#f8f8f8",
    padding: 14,
    borderRadius: 10,
    elevation: 2,
    marginBottom: 16,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    marginHorizontal: 4,
  },
  tabActive: {
    backgroundColor: "#FF6B00",
    borderColor: "#FF6B00",
  },
  tabText: {
    color: "#777",
  },
  tabTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    marginBottom: 10,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: "#ccc",
  },
  dealerName: {
    fontWeight: "bold",
    fontSize: 16,
  },
 address: {
  fontSize: 12,
  color: "#555",
  marginTop: 2,
  flexShrink: 1,
  flexWrap: "wrap",  // ✅ ensures wrapping
},
  note: {
    fontSize: 12,
    color: "#555",
    marginBottom: 12,
    marginTop: 6,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  phoneButton: {
    borderWidth: 1,
    borderColor: "#FF6B00",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  phoneText: {
    color: "#FF6B00",
    fontWeight: "600",
  },
  enquiryButton: {
    backgroundColor: "#FF6B00",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  enquiryText: {
    color: "#fff",
    fontWeight: "600",
  },
});

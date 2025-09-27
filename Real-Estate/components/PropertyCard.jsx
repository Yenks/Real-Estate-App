import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

const PropertyCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.area}>{item.area}</Text>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.agent}>{item.agent}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.btnText}>Get Callback</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonOutline}>
            <Text style={styles.btnOutlineText}>Contact</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PropertyCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
  },
  image: { width: 100, height: 100, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 },
  details: { flex: 1, padding: 10 },
  price: { fontSize: 16, fontWeight: "bold", color: "#000" },
  area: { color: "#444", marginTop: 2 },
  location: { color: "#444", marginTop: 2 },
  date: { fontSize: 12, color: "#999", marginTop: 2 },
  agent: { fontSize: 12, color: "#f60", marginTop: 2 },
  actions: { flexDirection: "row", marginTop: 8 },
  button: {
    backgroundColor: "#f60",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
    marginRight: 6,
  },
  btnText: { color: "#fff", fontSize: 12 },
  buttonOutline: {
    borderWidth: 1,
    borderColor: "#f60",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  btnOutlineText: { color: "#f60", fontSize: 12 },
});

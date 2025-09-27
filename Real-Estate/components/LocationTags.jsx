import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

const locations = [
  "Sriperumbudur",
  "Guduvancheri",
  "Tambaram",
  "Anna Nagar",
  "Urapakkam",
  "Sreeperamadurai", // example long label
  "Velachery",
  "Adyar",
];

const LocationTags = ({ onPressTag }) => {
  return (
    <View style={styles.container}>
      {locations.map((loc) => (
        <Pressable
          key={loc}
          style={({ pressed }) => [
            styles.tag,
            pressed && styles.tagPressed, // optional press feedback
          ]}
          onPress={() => onPressTag?.(loc)}
        >
          <Text numberOfLines={1} style={styles.tagText}>
            {loc}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default LocationTags;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap", // allows tags to wrap to next line
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tag: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6e6e6", // light gray border like your image
    paddingHorizontal: 14, // pill horizontal padding
    paddingVertical: 8, // pill vertical padding
    borderRadius: 999, // large radius for pill shape
    marginRight: 10, // spacing between pills horizontally
    marginBottom: 10, // spacing between rows
    minWidth: 80, // prevents tiny pills for short labels (optional)
    alignItems: "center",
    justifyContent: "center",
  },
  tagPressed: {
    opacity: 0.7,
  },
  tagText: {
    color: "#333",
    fontSize: 14,
  },
});

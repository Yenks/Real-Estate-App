import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

const PropertyForm = () => {
  const [form, setForm] = useState({
    state: "",
    location: "",
    projectName: "",
    address: "",
    saleType: "",
    ownership: "",
    floors: "",
    availability: "",
    floorProperty: "",
    possessionBy: "",
  });
  const [dropdown, setDropdown] = useState({ open: false, key: null });

  const dropdownOptions = {
    state: [
      { label: "Select state", value: "" },
      { label: "Lagos", value: "lagos" },
      { label: "Abuja", value: "abuja" },
    ],
    saleType: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
    ownership: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
    floors: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
    availability: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
    floorProperty: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
    possessionBy: [
      { label: "Select", value: "" },
      { label: "Option 1", value: "1" },
      { label: "Option 2", value: "2" },
    ],
  };

  const renderDropdown = (key, options) => (
    <View style={styles.dropdownWrapper}>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setDropdown({ open: true, key })}
      >
        <Text style={{ color: form[key] ? "#333" : "#aaa" }}>
          {options.find((o) => o.value === form[key])?.label || options[0].label}
        </Text>
      </TouchableOpacity>
      {dropdown.open && dropdown.key === key && (
        <View style={styles.dropdownList}>
          {options.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={styles.dropdownItem}
              onPress={() => {
                setForm({ ...form, [key]: option.value });
                setDropdown({ open: false, key: null });
              }}
            >
              <Text style={{ color: "#333" }}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <Text style={styles.label}>State*</Text>
        {renderDropdown("state", dropdownOptions.state)}

        <Text style={styles.label}>Property Location*</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter property location"
          value={form.location}
          onChangeText={(text) => setForm({ ...form, location: text })}
        />

        <Text style={styles.label}>Project or Society Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Name of project/society"
          value={form.projectName}
          onChangeText={(text) => setForm({ ...form, projectName: text })}
        />

        <Text style={styles.label}>Address*</Text>
        <TextInput
          style={styles.input}
          placeholder="Name of project/society"
          value={form.address}
          onChangeText={(text) => setForm({ ...form, address: text })}
        />

        <Text style={styles.sectionTitle}>Transaction Type, Property Availability</Text>

        {[
          { label: "Sale Type", key: "saleType" },
          { label: "Ownership", key: "ownership" },
          { label: "Number of Floors", key: "floors" },
          { label: "Availability", key: "availability" },
          { label: "Property on the Floor", key: "floorProperty" },
          { label: "Possession By", key: "possessionBy" },
        ].map(({ label, key }) => (
          <View key={key}>
            <Text style={styles.label}>{label}</Text>
            {renderDropdown(key, dropdownOptions[key])}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    marginBottom: 4,
    marginTop: 12,
    fontSize: 14,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  dropdownWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 8,
    position: "relative",
  },
  dropdown: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  dropdownList: {
    position: "absolute",
    top: 48,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    zIndex: 10,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  sectionTitle: {
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 15,
  },
});

export default PropertyForm;
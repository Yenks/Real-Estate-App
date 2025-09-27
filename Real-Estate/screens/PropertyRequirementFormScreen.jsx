import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import PropertyTypeSelectorHori from "../components/PropertyTypeSelectorHori";

const propertyTypes = [
  { label: "Flats/Apartments", value: "flats" },
  { label: "Houses/Villas", value: "houses" },
  { label: "Builder Floor", value: "builder_floor" },
  // add more as needed
];

const bedroomOptions = ["1 Rk", "1 BHK", "2 BHK", "3 BHK", "More"];

const PropertyRequirementForm = () => {
  const navigation = useNavigation();
  const [mode, setMode] = useState("residential"); // 'residential' or 'commercial'
  const [want, setWant] = useState("buy"); // 'buy' | 'rent' | 'pg'
  const [propertyType, setPropertyType] = useState(propertyTypes[0].value);
  const [bedroom, setBedroom] = useState(null);
  const [city, setCity] = useState("");
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [userRole, setUserRole] = useState("owner"); // 'owner' or 'agent'
  const [termsChecked, setTermsChecked] = useState(false);

  const handleSubmit = () => {
    if (!termsChecked) {
      alert("Please agree to Terms and Conditions");
      return;
    }
    const data = {
      mode,
      want,
      propertyType,
      bedroom,
      city,
      budgetMin,
      budgetMax,
      name,
      mobile,
      email,
      userRole,
    };
    console.log("Submit:", data);
    // API call or navigation here
    ;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Tell Us About Your Property Need!</Text>
        <Text style={styles.subHeader}>Get Property Alert In Your Inbox</Text>

        {/* Mode selection */}
        <View style={styles.radioRow}>
          <TouchableOpacity
            style={[
              styles.radioOption,
              mode === "residential" && styles.radioSelected,
            ]}
            onPress={() => setMode("residential")}
          >
            <Text
              style={
                mode === "residential"
                  ? styles.radioTextSelected
                  : styles.radioText
              }
            >
              Residential
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.radioOption,
              mode === "commercial" && styles.radioSelected,
            ]}
            onPress={() => setMode("commercial")}
          >
            <Text
              style={
                mode === "commercial"
                  ? styles.radioTextSelected
                  : styles.radioText
              }
            >
              Commercial
            </Text>
          </TouchableOpacity>
        </View>

        {/* Want: Buy / Rent / PG */}
        <View style={styles.radioRow}>
          {["buy", "rent", "pg"].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.radioOption,
                want === option && styles.radioSelected,
              ]}
              onPress={() => setWant(option)}
            >
              <Text
                style={
                  want === option ? styles.radioTextSelected : styles.radioText
                }
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Property Type */}
        <Text style={styles.sectionLabel}>Property Type</Text>
        <PropertyTypeSelectorHori />
        {/* Bedrooms */}
        <Text style={styles.sectionLabel}>Bedrooms</Text>
        <View style={styles.buttonRow}>
          {bedroomOptions.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.selectionButton,
                bedroom === opt && styles.selectionButtonSelected,
              ]}
              onPress={() => setBedroom(opt)}
            >
              <Text
                style={
                  bedroom === opt
                    ? styles.selectionTextSelected
                    : styles.selectionText
                }
              >
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* City */}
        <Text style={styles.sectionLabel}>City</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your city"
          value={city}
          onChangeText={setCity}
          placeholderTextColor="#888"
        />

        {/* Budget */}
        <Text style={styles.sectionLabel}>Budget</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.flex1]}
            placeholder="Min"
            keyboardType="numeric"
            value={budgetMin}
            onChangeText={setBudgetMin}
            placeholderTextColor="#888"
          />
          <TextInput
            style={[styles.input, styles.flex1, { marginLeft: 10 }]}
            placeholder="Max"
            keyboardType="numeric"
            value={budgetMax}
            onChangeText={setBudgetMax}
            placeholderTextColor="#888"
          />
        </View>

        <View style={{ paddingBottom: 12, paddingTop: 16 }}>
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>
            Please Enter Your Contacts Below
          </Text>
        </View>
        {/* Name details */}
        <Text style={styles.sectionLabel}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your Name"
          keyboardType="name-phone-pad"
          placeholderTextColor="#888"
        />
        {/* Contact details */}
        <Text style={styles.sectionLabel}>Mobile Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your mobile number"
          keyboardType="phone-pad"
          value={mobile}
          onChangeText={setMobile}
          placeholderTextColor="#888"
        />

        <Text style={styles.sectionLabel}>Email ID</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#888"
        />

        {/* I Am: Owner / Agent */}
        <Text style={styles.sectionLabel}>I Am</Text>
        <View style={styles.radioRow}>
          <TouchableOpacity
            style={[
              styles.radioOption,
              userRole === "owner" && styles.radioSelected,
            ]}
            onPress={() => setUserRole("owner")}
          >
            <Text
              style={
                userRole === "owner"
                  ? styles.radioTextSelected
                  : styles.radioText
              }
            >
              Owner
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.radioOption,
              userRole === "agent" && styles.radioSelected,
            ]}
            onPress={() => setUserRole("agent")}
          >
            <Text
              style={
                userRole === "agent"
                  ? styles.radioTextSelected
                  : styles.radioText
              }
            >
              Agent
            </Text>
          </TouchableOpacity>
        </View>

        {/* Terms checkbox simulation */}
        <TouchableOpacity
          onPress={() => setTermsChecked(!termsChecked)}
          style={styles.termsRow}
        >
          <View
            style={[styles.checkbox, termsChecked && styles.checkboxChecked]}
          />
          <Text style={styles.termsText}>
            Yes I agree to the Terms of Conditions
          </Text>
        </TouchableOpacity>

        {/* Submit button */}
      <TouchableOpacity
  style={styles.submitButton}
  onPress={() => {
    handleSubmit();          // your submit logic
    navigation.navigate("Main"); // navigate after submit
  }}
>
  <Text style={styles.submitButtonText}>
    Submit Your Property Requirement
  </Text>
</TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
  },
  subHeader: {
    color: "#888",
    marginTop: 4,
    marginBottom: 16,
  },
  radioRow: {
    flexDirection: "row",
    marginVertical: 8,
  },
  radioOption: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    alignItems: "center",
    marginRight: 8,
  },
  radioSelected: {
    borderColor: "orange",
    backgroundColor: "#fff5e5",
  },
  radioText: {
    color: "#555",
  },
  radioTextSelected: {
    color: "orange",
    fontWeight: "600",
  },
  sectionLabel: {
    marginTop: 16,
    marginBottom: 6,
    fontSize: 14,
    color: "#333",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  selectionButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  selectionButtonSelected: {
    borderColor: "orange",
    backgroundColor: "#fff2e5",
  },
  selectionText: {
    color: "#555",
  },
  selectionTextSelected: {
    color: "orange",
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
  row: {
    flexDirection: "row",
  },
  flex1: { flex: 1 },
  termsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
    borderRadius: 4,
  },
  checkboxChecked: {
    backgroundColor: "orange",
    borderColor: "orange",
  },
  termsText: {
    flex: 1,
    color: "#555",
  },
  submitButton: {
    backgroundColor: "orange",
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 30,
  },
  submitButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});

export default PropertyRequirementForm;

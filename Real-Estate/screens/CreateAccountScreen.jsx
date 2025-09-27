import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Linking,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import StepProgress from "../components/StepProgress";
import UseTypeSelector from "../components/UseTypeSelector";
import { useNavigation } from "@react-navigation/native";

const CreateAccountScreen = () => {
  const navigation = useNavigation();
  const [isChecked, setChecked] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      {/* Wrap everything in a ScrollView */}
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top view */}
        <View
          style={{
            flexDirection: "row",
            gap: 20,
            alignItems: "center",
            paddingBottom: 20,
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="keyboard-arrow-left" size={30} color="black" />
          </TouchableOpacity>

          <Text style={{ fontSize: 16, fontWeight: "600" }}>
            Sell / Rent your property for free
          </Text>
        </View>

        {/* Second View */}
        <View style={{ paddingVertical: 16 }}>
          <StepProgress currentStep={1} />
        </View>

        {/* "You are" selector */}
        <View style={{ paddingVertical: 20 }}>
          <Text style={{ fontWeight: "600", fontSize: 16 }}>You are</Text>
        </View>

        <View>
          <UseTypeSelector />
        </View>

        {/* Form Fields */}
        <View style={{ paddingTop: 30, flexDirection: "column", gap: 20 }}>
          {/* Name */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter your name"
              placeholderTextColor="#A2A7AF"
              style={styles.input}
            />
          </View>

          {/* Email */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter your email"
              placeholderTextColor="#A2A7AF"
              keyboardType="email-address"
              style={styles.input}
            />
          </View>

          {/* Company */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter company name"
              placeholderTextColor="#A2A7AF"
              style={styles.input}
            />
          </View>

          {/* Mobile */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter mobile number"
              placeholderTextColor="#A2A7AF"
              keyboardType="phone-pad"
              style={styles.input}
            />
          </View>

          {/* Location */}
          <View style={styles.inputWrapper}>
            <TextInput
              placeholder="Enter your location"
              placeholderTextColor="#A2A7AF"
              style={styles.input}
            />
          </View>
        </View>

        {/* ✅ Terms & Continue Section */}
        <View style={{ marginTop: 30 }}>
          {/* Custom Checkbox */}
          <TouchableOpacity
            onPress={() => setChecked(!isChecked)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={[styles.checkbox, isChecked && styles.checkboxChecked]}
            >
              {isChecked && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.termsText}>
              I have read and agree to the{" "}
              <Text
                style={styles.link}
                onPress={() => Linking.openURL("https://example.com/terms")}
              >
                Terms of Use
              </Text>
            </Text>
          </TouchableOpacity>

          {/* Continue Button */}
          <TouchableOpacity
            style={[styles.button, !isChecked && { backgroundColor: "#ccc" }]}
            disabled={!isChecked}
            onPress={() => navigation.navigate("VerifyMobile")}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  inputWrapper: {
    borderWidth: 1,
    paddingHorizontal: 10,
    height: 50,
    borderRadius: 12,
    borderColor: "#A2A7AF",
    justifyContent: "center",
  },
  input: {
    fontSize: 15,
    color: "#333",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#888",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: "orange",
    borderColor: "orange",
  },
  checkmark: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  termsText: {
    fontSize: 14,
    color: "#888",
    flexShrink: 1,
  },
  link: {
    color: "#3b82f6",
  },
  button: {
    width: "100%",
    backgroundColor: "orange",
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CreateAccountScreen;

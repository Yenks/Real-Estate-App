import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
//import Feather from '@expo/vector-icons/Feather';
import OptionSelector from "../components/OptionSelector";
import PropertyTypeSelector from "../components/PropertyTypeSelector";
import PropertyForm from "../components/PropertyForm";
import PropertyForm2 from "../components/PropertyForm2";
import PropertyForm4 from "../components/PropertyForm4";

const PostPropScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor:"white" }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* View 1 */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 16,
          }}
        >
          {/* V1 C1 */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <MaterialIcons name="keyboard-arrow-left" size={35} color="black" />
            <Text style={{ fontSize: 18 }}>Post Property</Text>
          </View>
          {/* V1 C2 */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <Ionicons name="notifications-outline" size={24} color="black" />
            <Image
              source={require("../assets/images/ManPro.jpg")}
              style={styles.ProPic}
            />
          </View>
        </View>

        {/* View 2 */}
        <View style={{ padding: 16, flexDirection: "column", gap: 20 }}>
          {/* V2 C1 */}
          <Text style={{ fontSize: 18 }}>Property Info & Location</Text>
          {/* V2 C2 */}
          <View>
            <OptionSelector />
          </View>
        </View>

        {/* View 3 */}
        <View>
          <PropertyTypeSelector />
        </View>

        {/* View 4 */}
        <View style={{}}>
          <PropertyForm />
        </View>

        {/* View 5-10 */}
        <View style={{}}>
            <PropertyForm2 />
        </View>
        <View style={{}}>
            <PropertyForm4 />
        </View>
        <View style={{marginTop:200}}></View>
       
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostPropScreen;

const styles = StyleSheet.create({
  ProPic: {
    height: 40,
    width: 40,
    borderRadius: 50,
  },
});

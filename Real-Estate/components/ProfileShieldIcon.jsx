import React from "react";
import { View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const ProfileShieldIcon = () => {
  return (
    <View
      style={{
        width: 50,
        height: 60,
        backgroundColor: "transparent",
        alignItems: "center",
      }}
    >
      {/* Top part (triangle) */}
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 25,
          borderRightWidth: 25,
          borderBottomWidth: 18,
          borderStyle: "solid",
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderBottomColor: "#2E7D32",
        }}
      />
      {/* Middle rectangle */}
      <View
        style={{
          width: 50,
          height: 25,
          backgroundColor: "#D9EFE9",
          justifyContent: "center",
          alignItems: "center",
          borderWidth:1,
          borderColor:"",
        }}
      >
        <MaterialIcons name="person-outline" size={18} color="#fff" />
      </View>
      {/* Bottom triangle */}
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 25,
          borderRightWidth: 25,
          borderTopWidth: 15,
          borderStyle: "solid",
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderTopColor: "#2E7D32",
        }}
      />
    </View>
  );
};

export default ProfileShieldIcon;

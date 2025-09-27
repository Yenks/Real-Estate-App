import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import HomeScreen from "../screens/HomeScreen";
import MoreScreen from "../screens/MoreScreen";
import ListPropertyScreen from "../screens/ListPropertyScreen";
import SearchScreen from "../screens/SearchScreen";
import VerifyMobileScreen from "../screens/VerifyMobileScreen";
import ConfirmMobileScreen from "../screens/ConfirmMobileScreen";
import CreateAccountScreen from "../screens/CreateAccountScreen";
import PostPropScreen from "../screens/PostPropScreen";
import PropertyRequirementFormScreen from "../screens/PropertyRequirementFormScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// BOTTOM TABS
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarIconStyle: {
          justifyContent: "center",
          alignItems: "center",
          marginTop: 4,
        },
        tabBarItemStyle: { alignItems: "center", justifyContent: "center" },
        tabBarStyle: { height: 65 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Entypo name="home" size={24} color="#003580" />
            ) : (
              <AntDesign name="home" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Feather name="search" size={24} color="black" />
            ) : (
              <Feather name="search" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="DonInside"
        component={CreateAccountScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <FontAwesome5 name="hand-holding-heart" size={24} color="black" />
            ) : (
              <FontAwesome5 name="hand-holding-heart" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="ListProperty"
        component={ListPropertyScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <MaterialIcons name="checklist" size={24} color="black" />
            ) : (
              <MaterialIcons name="checklist" size={24} color="black" />
            ),
        }}
      />

      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarLabel: "",
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Feather name="more-vertical" size={24} color="black" />
            ) : (
              <Feather name="more-vertical" size={24} color="black" />
            ),
        }}
      />
    </Tab.Navigator>
  );
}

// STACK NAVIGATOR
export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={BottomTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
       options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
         options={{ headerShown: false }}
        
      />
      <Stack.Screen
        name="CreateAccount"
        component={CreateAccountScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ListProperty"
        component={ListPropertyScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="More"
        component={MoreScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VerifyMobile"
        component={VerifyMobileScreen}
       options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ConfirmMobile"
        component={ConfirmMobileScreen}
       options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PostProp"
        component={PostPropScreen}
       options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PropertyRequirementForm"
        component={PropertyRequirementFormScreen}
       options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

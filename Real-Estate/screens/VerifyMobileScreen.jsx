import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";

import StepProgress from "../components/StepProgress";
const VerifyMobileScreen = () => {
  const navigation = useNavigation();
  
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white",paddingHorizontal: 16, }}>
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


      {/* View 2 */}
       <View style={{ paddingVertical: 16 }}>
          <StepProgress currentStep={2} />
        </View>

        {/* View 3 */}
        <View>
            <Text>Change Mobile Number</Text>
        </View>

        {/* View 4 */}
        {/* Form Fields */}
                <View style={{ paddingTop: 30, flexDirection: "column", gap: 5 }}>
                  {/* Name */}
                   <View>
            <Text>Enter Mobile Number</Text>
        </View>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      placeholder="Mobile Number"
                      placeholderTextColor="#A2A7AF"
                      style={styles.input}
                    />
                  </View>
                  </View>


                      <View style={{paddingTop:50, paddingBottom:20}}>
                         <TouchableOpacity
                              style={styles.button }
                              onPress={() => navigation.navigate("ConfirmMobile")}
                            >
                              <Text style={styles.buttonText}>Save & Verify</Text>
                            </TouchableOpacity>
                      </View>


                      <View style={{ borderRadius:16, height:60, width:"100%", backgroundColor:"#F3F4F5", padding:8, justifyContent:"center"}}>
                        <Text style={{fontWeight:"600"}}>Note:</Text>
                        <Text>To edit & save your no. You need to verify it.</Text>
                      </View>

    </SafeAreaView>
  );
};

export default VerifyMobileScreen;

const styles = StyleSheet.create({
  inputWrapper: {
    borderWidth: 1,
    paddingHorizontal: 10,
    height: 50,
    borderRadius: 12,
    borderColor: "#A2A7AF",
    justifyContent: "center",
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
})
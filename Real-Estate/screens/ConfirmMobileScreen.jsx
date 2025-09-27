import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import StepProgress from "../components/StepProgress";
import Feather from '@expo/vector-icons/Feather';

import VerificationInput from "../components/VerificationInput";


const ConfirmMobileScreen = () => {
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
        <View style={{flexDirection:"row", justifyContent:"space-between", alignItems:"center"}}>
            <Text style={{fontWeight:"600"}}>Mobile Verification</Text>
            <View style={{flexDirection:"row", justifyContent:"center", gap:10}}>
                <SimpleLineIcons name="pencil" size={20} color="#FF6D17" />
                <Text style={{color:"#FF6D17"}}>Edit</Text>

            </View>
        </View>


        {/* Extra text Field */}
      <View style={{ alignItems: "center", justifyContent: "center", paddingTop: 12 }}>
  <Text style={{ textAlign: "center" }}>
    4 digit code has been sent to your registered number{" "}
    <Text style={{ fontWeight: "bold", color: "#000" }}>1234567890</Text>
  </Text>
</View>



        {/* View 4 */}
        {/* Form Fields */}
    
     <View style={{ paddingVertical: 16 }}>
           <VerificationInput/>
     </View>



    {/* Later part */}

                      <View style={{paddingTop:50, paddingBottom:20}}>
                         <TouchableOpacity
                              style={styles.button }
                              onPress={() => navigation.navigate("PostProp")}
                            >   
                              <Text style={styles.buttonText}>Confirm</Text>
                            </TouchableOpacity>
                      </View>

                    <View style={{flexDirection:"row" , gap:25, paddingTop:50, }}>

        <TouchableOpacity style={{ borderRadius:16, height:50, width:"45%", backgroundColor:"#F3F4F5", padding:8, justifyContent:"center", alignItems:"center", flexDirection:"row" , gap:12}}>
                       
                       <MaterialIcons name="loop" size={24} color="#FF6D17" />
                        <Text style={{fontWeight:"600"}}>Resend OTP</Text>
                        
                      </TouchableOpacity>

                      <TouchableOpacity style={{ borderRadius:16, height:50, width:"45%", backgroundColor:"#F3F4F5", padding:8, justifyContent:"center", alignItems:"center", flexDirection:"row" , gap:12}}>
                       
                       <Feather name="phone-call" size={24} color="#FF6D17" />
                        <Text style={{fontWeight:"600"}}>Call For OTP</Text>
                        
                      </TouchableOpacity>
                    </View>

                      

    </SafeAreaView>
  );
};

export default ConfirmMobileScreen;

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
    backgroundColor: "#FF6D17",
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
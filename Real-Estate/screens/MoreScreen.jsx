
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,

  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Radio from '../components/Radio';

const MoreScreen = () => {
  
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-ios" size={20} color="#000" />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Report an issue</Text>
         
        </View>
      </View>

  

      {/* Name */}
      <Text style={styles.label}>Name</Text>
      <TextInput placeholder="Enter your name" placeholderTextColor="#A2A7AF" style={styles.input} />

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="Enter your email"
        placeholderTextColor="#A2A7AF"
        style={styles.input}
        keyboardType="email-address"
      />

      {/* Phone Number */}
      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        placeholder="Enter your phone number"
        placeholderTextColor="#A2A7AF"
        style={styles.input}
        keyboardType="phone-pad"
      />

      {/* Multiline Interest */}
      <TextInput
        placeholder="I am interested in this property."
        placeholderTextColor="#A2A7AF"
        style={[styles.input, { height: 100 }]}
        multiline
      />

      {/* Radio Buttons  */}
     <View style={{ paddingVertical: 20 }}>
       <Radio onSelect={(value) => console.log(value)} />
     </View>

      {/* Submit */}
      <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitText}>Submit Property</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default MoreScreen;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 16,
    paddingTop: 50,
    backgroundColor: '#fff',
    paddingBottom: 70,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 40,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 12,
    color: '#777',
  },
  agentBox: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  agentImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  agentName: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  agentInfo: {
    fontSize: 12,
    color: '#666',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  label: {
    marginTop: 12,
    marginBottom: 6,
    fontWeight: '600',
  },
  radioRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f60',
    marginRight: 6,
  },
  filledCircle: {
    backgroundColor: '#f60',
  },
  radioText: {
    fontSize: 14,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#f60',
    marginRight: 8,
    marginTop: 4,
  },
  checkedBox: {
    backgroundColor: '#f60',
  },
  agreeText: {
    flex: 1,
    fontSize: 12,
    color: '#666',
  },
  submitBtn: {
    backgroundColor: '#f60',
    padding: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native'; 

const PropertyForm4 = () => {
  const [description, setDescription] = useState('');
  const maxLength = 2000;
  const navigation = useNavigation();
  return (

    <View style={styles.container}>
      <Text style={styles.title}>Property Descriptions</Text>

      <TextInput
        style={styles.textArea}
        placeholder="Maximum 2000 characters"
        multiline
        maxLength={maxLength}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.charCount}>
        Tell us more about the property, what makes it stand out? ({maxLength - description.length}/{maxLength})
      </Text>

      <TouchableOpacity>
        <Text style={styles.additionalInfo}>Add Additional Info</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.continueButton} onPress={() => navigation.navigate("PropertyRequirementForm")}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 15,
  },
  textArea: {
borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    height: 120,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  additionalInfo: {
    color: '#f97316',
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 18,
  },
  continueButton: {
    backgroundColor: '#f97316',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  continueText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600',
  },
});

export default PropertyForm4;
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Picker, TouchableOpacity } from 'react-native';

const PropertyForm3 = () => {
  const [areaUnit, setAreaUnit] = useState('');
  const areaUnits = ['Sqft', 'Sqm', 'Acre'];

  const renderInputRow = (label, placeholder, showDropdown = false) => (
    <View style={styles.row}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{label}</Text>
        <TextInput placeholder={placeholder} style={styles.input} />
      </View>
      {showDropdown && (
        <View style={styles.dropdownContainer}>
          <Text style={styles.label}>{' '}</Text>
          <Picker
            selectedValue={areaUnit}
            style={styles.dropdown}
            onValueChange={(itemValue) => setAreaUnit(itemValue)}
          >
            <Picker.Item label="Area Unit" value="" />
            {areaUnits.map((unit, idx) => (
              <Picker.Item key={idx} label={unit} value={unit} />
            ))}
          </Picker>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
<Text style={styles.sectionTitle}>Property Feature & Price</Text>

      {renderInputRow('Built Up Area', 'Built up area', true)}
      {renderInputRow('Carpet Area', 'Carpet Area', true)}
      {renderInputRow('Super Area', 'Super area', true)}
      {renderInputRow('Plot / Land Area*', 'Plot / land area', true)}
      {renderInputRow('Expected Price*', 'Enter Total Price')}
      {renderInputRow('Booking Amount', 'Booking Amount')}
      {renderInputRow('Maintenance Charges', 'Booking Amount')}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  inputContainer: {
    flex: 1.2,
    marginRight: 8,
  },
  dropdownContainer: {
    flex: 1,
  },
  label: {
    marginBottom: 4,
    fontSize: 13,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
  },
  dropdown: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
  },
});

export default PropertyForm3;
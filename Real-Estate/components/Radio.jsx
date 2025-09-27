import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

const reasons = [
  'Property Sold / Rented Out',
  'Advertiser Not Responding / Not Reachable',
  'Incorrect Location / Address',
  'Fake / Incorrect Images',
  'Wrong Property Details (Price / Location / Etc )',
  'Other',
];

const Radio = ({ onSelect }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePress = (index) => {
    setSelectedIndex(index);
    if (onSelect) {
      onSelect(reasons[index]); // pass selected value back if needed
    }
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity style={styles.optionContainer} onPress={() => handlePress(index)}>
      <View style={[styles.radioCircle, selectedIndex === index && styles.radioSelected]}>
        {selectedIndex === index && <View style={styles.radioDot} />}
      </View>
      <Text style={styles.optionText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={reasons}
      renderItem={renderItem}
      keyExtractor={(item, index) => index.toString()}
      scrollEnabled={false}
    />
  );
};

export default Radio;

const styles = StyleSheet.create({
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ff6600',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioSelected: {
    borderColor: '#ff6600',
  },
  radioDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#ff6600',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
    flexShrink: 1,
  },
});

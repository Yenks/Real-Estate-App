import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // Make sure this package is installed

const options = [
  { label: 'Flats/Apartments', icon: 'home-city-outline' },
  { label: 'Independent Houses/...', icon: 'home-outline' },
  { label: 'Builder Floor', icon: 'office-building-outline' },
  { label: 'Residential Plot', icon: 'map-outline' },
  { label: 'Office Space', icon: 'briefcase-outline' },
  { label: 'More', icon: 'dots-horizontal' },
];

const PropertyTypeSelector = () => {
  const [selected, setSelected] = useState('Flats/Apartments');

  return (
    <View style={styles.grid}>
      {options.map((item) => (
        <TouchableOpacity
          key={item.label}
          style={[
            styles.card,
            selected === item.label && styles.selectedCard
         ]}
          onPress={() => setSelected(item.label)}
        >
          <Icon
            name={item.icon}
            size={28}
            color={selected === item.label ? '#f60' : '#999'}
          />
          <Text
            style={[
              styles.cardText,
              selected === item.label && styles.selectedText
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
    padding: 10,
  },
  card: {
    width: '47%',
    paddingVertical: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedCard: {
    borderColor: '#f60',
    backgroundColor: '#fff5e6',
  },
  cardText: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  selectedText: {
    color: '#f60',
    fontWeight: '600',
  },
});

export default PropertyTypeSelector;
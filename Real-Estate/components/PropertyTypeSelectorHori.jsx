import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';


const options = [
  { label: 'Flats/Apartments', icon: 'home-city-outline' },
  { label: 'Independent Houses/...', icon: 'home-outline' },
  { label: 'Builder Floor', icon: 'office-building-outline' },
  { label: 'Residential Plot', icon: 'map-outline' },
  { label: 'Office Space', icon: 'briefcase-outline' },
  { label: 'More', icon: 'dots-horizontal' },
];

const PropertyTypeSelectorHori = () => {
  const [selected, setSelected] = useState('Flats/Apartments');

  return (
    <View style={{ paddingVertical: 10 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {options.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.card,
              selected === item.label && styles.selectedCard,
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
                selected === item.label && styles.selectedText,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 10,
    gap: 12,
  },
  card: {
    width: 120, // fixed width so they scroll horizontally
    paddingVertical: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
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

export default PropertyTypeSelectorHori;

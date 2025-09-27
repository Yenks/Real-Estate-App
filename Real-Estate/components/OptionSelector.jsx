import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const options = ['Sell', 'Rent/Lease', 'PG'];

const OptionSelector = () => {
  const [selected, setSelected] = useState('Sell');

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          onPress={() => setSelected(option)}
          style={[
            styles.option,
            selected === option && styles.selectedOption
          ]}
        >
          {selected === option && <View style={styles.circle} />}
          <Text style={[
            styles.text,
            selected === option && styles.selectedText
          ]}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selectedOption: {
    borderColor: '#f60',
  },
  circle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#f60',
    marginRight: 6,
  },
  text: {
    color: '#777',
    fontSize: 16,
  },
  selectedText: {
    color: '#f60',
    fontWeight: '600',
  },
});

export default OptionSelector;


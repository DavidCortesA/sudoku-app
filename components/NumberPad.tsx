import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  onSelect: (num: number) => void;
}

const NumberPad: React.FC<Props> = ({ onSelect }) => {
  return (
    <View style={styles.container}>
      {[1,2,3,4,5,6,7,8,9].map((num) => (
        <TouchableOpacity key={num} style={styles.button} onPress={() => onSelect(num)}>
          <Text style={styles.text}>{num}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default NumberPad;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 10,
  },
  button: {
    width: 55,
    height: 55,
    margin: 5,
    backgroundColor: '#eee',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    color: '#333',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  onBack?: () => void;
  onUndo?: () => void;
  onErase?: () => void;
  onHint?: () => void;
  hintsLeft?: number;
}

const ActionBar: React.FC<Props> = ({ onUndo, onErase, onHint, hintsLeft = 5 }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onUndo} style={styles.button}>
        <Ionicons name="arrow-undo" size={24} color="#333" />
      </TouchableOpacity>

      <TouchableOpacity onPress={onErase} style={styles.button}>
        <Ionicons name="trash" size={24} color="#333" />
      </TouchableOpacity>

      <TouchableOpacity onPress={onHint} disabled={hintsLeft <= 0} style={styles.button}>
        <Ionicons name="bulb" size={24} color={hintsLeft > 0 ? '#333' : '#aaa'} />
        <Text style={styles.hintText}>{hintsLeft}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ActionBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    alignItems: 'center',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 5,
    backgroundColor: '#eee',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  hintText: {
    fontSize: 12,
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ffcc00',
    borderRadius: 10,
    paddingHorizontal: 5,
    color: '#333',
    fontWeight: 'bold',
    paddingVertical: 3,
  },
});

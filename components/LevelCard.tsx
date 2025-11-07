import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  level: number;
  unlocked: boolean;
  onPress: () => void;
}

const LevelCard: React.FC<Props> = ({ level, unlocked, onPress }) => (
  <TouchableOpacity
    disabled={!unlocked}
    onPress={onPress}
    style={[styles.card, !unlocked && styles.locked]}
  >
    <Text style={styles.text}>{level}</Text>
  </TouchableOpacity>
);

export default LevelCard;

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 60,
    borderRadius: 12,
    margin: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
  },
  locked: {
    backgroundColor: '#ccc',
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

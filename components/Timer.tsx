import React, { useEffect, useState } from 'react';
import { Text, StyleSheet } from 'react-native';

interface Props {
  isRunning: boolean;
  initialTime?: number;
  onTimeChange?: (time: number) => void;
}

const Timer: React.FC<Props> = ({ isRunning, initialTime = 0, onTimeChange }) => {
  const [time, setTime] = useState(initialTime);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => {
          const updated = prev + 1;
          onTimeChange?.(updated);
          return updated;
        });
      }, 1000);
    } else if (!isRunning && interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return <Text style={styles.text}>⏱️ {formatTime(time)}</Text>;
};

export default Timer;

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});

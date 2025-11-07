import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Alert, TouchableOpacity } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ActionBar from '@/components/ActionBar';
import SudokuBoard from '@/components/SudokuBoard';
import NumberPad from '@/components/NumberPad';
import Timer from '@/components/Timer';
import ConfettiModal from '@/components/ConfettiModal';
import { GameProgress, getItem, getProgress, saveItem, saveProgress } from '@/utils/storage';
import { generateSudoku } from '@/utils/sudokuGenerator';
import { validateBoard, isComplete } from '@/utils/validateBoard';
import { Difficulty } from '@/utils/progress';
import { unlockNextLevel } from "@/utils/levelProgress";

const difficultyGradients: Record<string, readonly [string, string]> = {
  facil: ['#4CAF50', '#81C784'] as const,
  medio: ['#FF9800', '#FFB74D'] as const,
  dificil: ['#F44336', '#E57373'] as const,
  extremo: ['#9C27B0', '#BA68C8'] as const,
};

const difficulties = ["easy", "medium", "hard", "extreme"];

const GameScreen = () => {
  const { difficulty, level } = useLocalSearchParams<{ difficulty: string; level: string }>();
  const currentLevel = parseInt(level ?? "1", 10);
  const router = useRouter();
  const [board, setBoard] = useState<number[][]>(
    generateSudoku(difficulty as Difficulty)
  );
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [time, setTime] = useState(0);
  const [hintsLeft, setHintsLeft] = useState(5);
  const [showWin, setShowWin] = useState(false);

  const STORAGE_KEY = `@progress_${difficulty}`;

  const [progress, setProgress] = useState<GameProgress | null>(null);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    const loadProgress = async () => {
      const data = await getProgress();
      setProgress(data);
    };
    loadProgress();
  }, []);

  const handleWin = async () => {
    if (isWon) return; // evita múltiples ejecuciones
    setIsWon(true);

    Alert.alert("🎉 ¡Felicidades!", "Has completado este nivel.", [{ text: "OK" }]);

    const currentIndex = difficulties.indexOf(difficulty);
    const nextDifficulty = difficulties[currentIndex + 1];

    if (progress && nextDifficulty && !progress[nextDifficulty]) {
      const updatedProgress = {
        ...progress,
        [nextDifficulty]: true,
      };
      setProgress(updatedProgress);
      await saveProgress(updatedProgress);
    }
  };

  const handleBoardChange = (row: number, col: number, value: number) => {
    const newBoard = board.map((r) => [...r]);
    newBoard[row][col] = value;
    setBoard(newBoard);
    if (isComplete(newBoard) && validateBoard(newBoard)) {
      handleWin();
    }
  };


  // Cargar progreso
  useEffect(() => {
    (async () => {
      const saved = await getItem<{ board: number[][]; time: number; hintsLeft: number }>(STORAGE_KEY);
      if (saved) {
        setBoard(saved.board);
        setTime(saved.time);
        setHintsLeft(saved.hintsLeft);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Guardar progreso
  useEffect(() => {
    (async () => {
      await saveItem(STORAGE_KEY, { board, time, hintsLeft });
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, time, hintsLeft]);

  const handleSelectCell = (row: number, col: number) => {
    setSelectedCell({ row, col });
  };

  const handleSelectNumber = async (num: number) => {
    if (!selectedCell) return;

    const newBoard = board.map((r) => [...r]);
    newBoard[selectedCell.row][selectedCell.col] = num;

    if (!validateBoard(newBoard)) {
      Alert.alert("Error", "Número repetido en fila, columna o bloque");
      return;
    }

    setBoard(newBoard);

    if (isComplete(newBoard)) {
      setIsRunning(false);
      setShowWin(true);

      // 🔓 Desbloquea el siguiente nivel (sin navegar aún)
      await unlockNextLevel(difficulty as string, currentLevel);
    }
  };

  const handleErase = () => {
    if (!selectedCell) return;
    const newBoard = board.map((r) => [...r]);
    newBoard[selectedCell.row][selectedCell.col] = 0;
    setBoard(newBoard);
  };

  const handleHint = () => {
    if (hintsLeft <= 0) return;
    Alert.alert('Ayuda', 'Se muestra una pista (a implementar)');
    setHintsLeft((prev) => prev - 1);
  };

  const handleCloseWin = () => {
    setShowWin(false);

    setTimeout(() => {
      router.replace(`/levels/${difficulty}`);
    }, 600); // pequeña pausa para cerrar confeti antes de volver
  };

  const gradientColors = difficultyGradients[difficulty ?? 'facil'];

  return (
    <LinearGradient colors={gradientColors} style={styles.gradientBackground}>
      <Stack.Screen
        options={{
          title: difficulty ? difficulty.toUpperCase() : 'SUDOKU',
          headerStyle: { backgroundColor: 'transparent' },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
          headerTransparent: true,
          headerShadowVisible: false,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={{ paddingHorizontal: 10 }}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.container}>
        <ActionBar
          onErase={handleErase}
          onHint={handleHint}
          hintsLeft={hintsLeft}
        />

        <Timer isRunning={isRunning} initialTime={time} onTimeChange={setTime} />

        <Text style={styles.title}>{difficulty?.toUpperCase()} MODE</Text>

        <SudokuBoard
          board={board}
          selected={selectedCell}
          onSelect={handleSelectCell}
          onChange={handleBoardChange}
        />

        <NumberPad onSelect={handleSelectNumber} />

        <ConfettiModal visible={showWin} onClose={handleCloseWin} />
      </View>
    </LinearGradient>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingTop: 20,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 70,
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#222',
  },
});

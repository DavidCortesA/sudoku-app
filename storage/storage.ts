import AsyncStorage from '@react-native-async-storage/async-storage';

export type GameProgress = {
  difficulty: 'easy' | 'medium' | 'hard' | 'extreme';
  level: number;
  completed: boolean;
  timeElapsed: number; // en segundos
  board?: number[][]; // tablero actual (si el jugador no ha terminado)
  solution?: number[][]; // solución del sudoku
  hintsUsed?: number;
};

// 🔹 Guardar datos genéricos
export const saveData = async (key: string, value: any): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

// 🔹 Obtener datos
export const getData = async <T>(key: string): Promise<T | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) as T : null;
  } catch (error) {
    console.error('Error reading data:', error);
    return null;
  }
};

// 🔹 Eliminar datos
export const removeData = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing data:', error);
  }
};

// 🔹 Guardar progreso del juego
export const saveGameProgress = async (progress: GameProgress): Promise<void> => {
  const key = `sudoku_progress_${progress.difficulty}_${progress.level}`;
  await saveData(key, progress);
};

// 🔹 Obtener progreso de un nivel específico
export const getGameProgress = async (
  difficulty: GameProgress['difficulty'],
  level: number
): Promise<GameProgress | null> => {
  const key = `sudoku_progress_${difficulty}_${level}`;
  return await getData<GameProgress>(key);
};

// 🔹 Obtener todos los niveles desbloqueados de una dificultad
export const getUnlockedLevels = async (
  difficulty: GameProgress['difficulty']
): Promise<number[]> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const filtered = keys.filter((key) => key.startsWith(`sudoku_progress_${difficulty}_`));
    const progressList = await AsyncStorage.multiGet(filtered);

    const completedLevels = progressList
      .map(([_, value]) => {
        if (!value) return null;
        const parsed = JSON.parse(value);
        return parsed.completed ? parsed.level : null;
      })
      .filter((level) => level !== null) as number[];

    return completedLevels;
  } catch (error) {
    console.error('Error fetching unlocked levels:', error);
    return [];
  }
};

// 🔹 Limpiar todo el progreso (útil para testing o reiniciar el juego)
export const clearAllProgress = async (): Promise<void> => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const sudokuKeys = keys.filter((key) => key.startsWith('sudoku_progress_'));
    await AsyncStorage.multiRemove(sudokuKeys);
  } catch (error) {
    console.error('Error clearing progress:', error);
  }
};

import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveItem<T>(key: string, value: T): Promise<void> {
  try {
    const json = JSON.stringify(value);
    await AsyncStorage.setItem(key, json);
  } catch (e) {
    console.error('Error al guardar en AsyncStorage:', e);
  }
}

export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? (JSON.parse(json) as T) : null;
  } catch (e) {
    console.error('Error al obtener de AsyncStorage:', e);
    return null;
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.error('Error al eliminar de AsyncStorage:', e);
  }
}

const PROGRESS_KEY = "sudoku_progress";

export interface GameProgress {
  [difficulty: string]: boolean; // ej: { easy: true, medium: true, hard: false, extreme: false }
}

export const getProgress = async (): Promise<GameProgress> => {
  try {
    const jsonValue = await AsyncStorage.getItem(PROGRESS_KEY);
    return jsonValue ? JSON.parse(jsonValue) : { easy: true, medium: false, hard: false, extreme: false };
  } catch (e) {
    console.error("Error loading progress:", e);
    return { easy: true, medium: false, hard: false, extreme: false };
  }
};

export const saveProgress = async (progress: GameProgress) => {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Error saving progress:", e);
  }
};
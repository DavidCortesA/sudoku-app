import AsyncStorage from "@react-native-async-storage/async-storage";

export interface LevelProgress {
  unlocked: boolean[];
}

export async function getLevelProgress(difficulty: string): Promise<LevelProgress> {
  try {
    const key = `progress-${difficulty}`;
    const saved = await AsyncStorage.getItem(key);

    if (saved) return JSON.parse(saved);

    // Si no hay progreso, desbloquea solo el primer nivel
    const initial = { unlocked: Array(30).fill(false) };
    initial.unlocked[0] = true;
    await AsyncStorage.setItem(key, JSON.stringify(initial));
    return initial;
  } catch (err) {
    console.error("Error loading level progress:", err);
    return { unlocked: Array(30).fill(false) };
  }
}

export async function unlockNextLevel(difficulty: string, currentLevel: number) {
  try {
    const key = `progress-${difficulty}`;
    const saved = await AsyncStorage.getItem(key);
    const progress: LevelProgress = saved
      ? JSON.parse(saved)
      : { unlocked: Array(30).fill(false) };

    if (currentLevel < 30) {
      progress.unlocked[currentLevel] = true; // desbloquea el siguiente (índice actual + 1)
      await AsyncStorage.setItem(key, JSON.stringify(progress));
    }
  } catch (err) {
    console.error("Error unlocking next level:", err);
  }
}
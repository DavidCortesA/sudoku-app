import AsyncStorage from "@react-native-async-storage/async-storage";

export type Difficulty = "easy" | "medium" | "hard" | "extreme";

const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard", "extreme"];
const STORAGE_KEY = "@unlocked_levels";

export async function getUnlockedLevels(): Promise<Difficulty[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : ["easy"]; // Por defecto solo 'easy'
}

export async function saveUnlockedLevels(levels: Difficulty[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(levels));
}

export async function unlockNextLevel(current: Difficulty) {
  const levels = await getUnlockedLevels();
  const index = DIFFICULTIES.indexOf(current);
  if (index === -1 || index === DIFFICULTIES.length - 1) return;
  const nextLevel = DIFFICULTIES[index + 1];
  if (!levels.includes(nextLevel)) {
    const updated = [...levels, nextLevel];
    await saveUnlockedLevels(updated);
  }
}

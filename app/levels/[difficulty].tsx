import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

interface ProgressData {
  unlocked: boolean[];
}

const difficultyGradients: Record<string, readonly [string, string]> = {
  facil: ["#4CAF50", "#81C784"],
  medio: ["#FF9800", "#FFB74D"],
  dificil: ["#F44336", "#E57373"],
  extremo: ["#9C27B0", "#BA68C8"],
};

export default function LevelsScreen() {
  const { difficulty } = useLocalSearchParams<{ difficulty: string }>();
  const router = useRouter();

  const [progress, setProgress] = useState<ProgressData>({
    unlocked: Array(30).fill(false),
  });

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const key = `progress-${difficulty}`;
        const saved = await AsyncStorage.getItem(key);
        if (saved) {
          setProgress(JSON.parse(saved));
        } else {
          const initial = { unlocked: Array(30).fill(false) };
          initial.unlocked[0] = true;
          setProgress(initial);
          await AsyncStorage.setItem(key, JSON.stringify(initial));
        }
      } catch (err) {
        console.log("Error loading progress:", err);
      }
    };

    loadProgress();
  }, [difficulty]);

  const handleLevelPress = (index: number) => {
    if (!progress.unlocked[index]) return;
    router.push(`/game/${difficulty}?level=${index + 1}`);
  };

  const renderItem = ({ item, index }: { item: boolean; index: number }) => (
    <TouchableOpacity
      style={[
        styles.levelButton,
        item ? styles.unlocked : styles.locked,
      ]}
      onPress={() => handleLevelPress(index)}
    >
      {item ? (
        <Text style={styles.levelText}>{index + 1}</Text>
      ) : (
        <View style={[styles.gradient, { backgroundColor: "#ccc" }]}>
          <Text style={[styles.levelText, { opacity: 0.5 }]}>🔒</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const gradientColors = difficultyGradients[difficulty ?? "facil"];

  return (
    <LinearGradient colors={gradientColors} style={styles.gradientBackground}>
      <Stack.Screen
        options={{
          title: difficulty ? difficulty.toUpperCase() : "Niveles",
          headerStyle: { backgroundColor: "transparent" },
          headerTintColor: "#fff",
          headerTitleAlign: "center",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 18,
          },
          headerTransparent: true,
          headerShadowVisible: false,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={{ paddingHorizontal: 10, backgroundColor: 'transparent' }}
            >
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>
          ),
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>Selecciona un nivel</Text>

        <FlatList
          data={progress.unlocked}
          keyExtractor={(_, i) => i.toString()}
          renderItem={renderItem}
          numColumns={5}
          contentContainerStyle={styles.grid}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    paddingTop: 100,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  grid: {
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 40,
  },
  levelButton: {
    width: 60,
    height: 60,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    margin: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 4,
  },
  unlocked: {
    backgroundColor: "rgba(255,255,255,0.85)",
  },
  locked: {
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  levelText: {
    color: "#222",
    fontSize: 18,
    fontWeight: "bold",
  },
  gradient: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});

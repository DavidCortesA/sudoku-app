import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatTime } from "../utils/formatTime";
import { Ionicons } from "@expo/vector-icons";

const difficultyGradients = {
  facil: ["#4CAF50", "#81C784"] as const,
  medio: ["#FF9800", "#FFB74D"] as const,
  dificil: ["#F44336", "#E57373"] as const,
  extremo: ["#9C27B0", "#BA68C8"] as const,
};

// Cantidad de estrellas o íconos por dificultad
const difficultyIcons = {
  facil: { icon: "star", count: 1 },
  medio: { icon: "star", count: 2 },
  dificil: { icon: "star", count: 3 },
  extremo: { icon: "flame", count: 4 },
};

export default function HomeScreen() {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState<number | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const saved = await AsyncStorage.getItem("CURRENT_GAME");
        if (saved) {
          const parsed = JSON.parse(saved);
          setCurrentTime(parsed?.elapsedTime ?? 0);
        }
      } catch (err) {
        console.log("Error loading progress", err);
      }
    };
    loadProgress();
  }, []);

  const handleContinue = () => {
    router.push("/levels/facil");
  };

  const handleSelectDifficulty = (difficulty: string) => {
    router.push(`/levels/${difficulty}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧩 Sudoku Challenge</Text>

      {currentTime !== null && (
        <TouchableOpacity
          style={[styles.button, styles.continueButton]}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Continuar {formatTime(currentTime)}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.buttonsContainer}>
        {Object.entries(difficultyGradients).map(([level, colors]) => {
          const { icon, count } = difficultyIcons[level as keyof typeof difficultyIcons];
          return (
            <TouchableOpacity
              key={level}
              onPress={() => handleSelectDifficulty(level)}
              activeOpacity={0.85}
            >
              <LinearGradient colors={colors} style={styles.gradientButton}>
                <View style={styles.iconRow}>
                  {Array.from({ length: count }).map((_, i) => (
                    <Ionicons
                      key={i}
                      name={icon as any}
                      size={22}
                      color="#fff"
                      style={{ marginRight: 4 }}
                    />
                  ))}
                </View>
                <Text style={styles.buttonText}>{level.toUpperCase()}</Text>
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 40,
  },
  buttonsContainer: {
    gap: 15,
  },
  gradientButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    textTransform: "capitalize",
  },
  continueButton: {
    backgroundColor: "#27ae60",
    marginBottom: 30,
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 40,
  },
    iconRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 5,
  },
  button: { paddingVertical: 15, paddingHorizontal: 40, borderRadius: 10, marginBottom: 10, },
});

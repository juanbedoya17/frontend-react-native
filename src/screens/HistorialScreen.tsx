import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HistorialScreen() {
  return (
    <LinearGradient colors={['#4facfe', '#00f2fe']} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>

        <Text style={styles.title}>📊 Historial emocional</Text>

        <Text style={styles.item}>Feliz - 20/03/2026</Text>
        <Text style={styles.item}>Triste - 19/03/2026</Text>

      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  title: {
    fontSize: 24,
    color: "white",
    marginBottom: 20,
    textAlign: "center"
  },

  item: {
    color: "white",
    marginBottom: 10
  }
});
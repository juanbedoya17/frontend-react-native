import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  getRetosByEmocion,
  getRetosCompletados,
  completarReto,
  EliminarRetoCompletado,
} from "../services/RetosService";

// ================================
const EmocionToIdMap: Record<string, number> = {
  Feliz: 1,
  Triste: 2,
  Estresado: 3,
  Cansado: 4,
  Motivado: 5,
  Irritado: 6,
  Neutral: 7,
  Ansioso: 8,
  Inspirado: 9,
  Emocionado: 10,
};

const ITEMS = 5;

// ================================
export default function RetosScreen({ navigation }: any) {
  const [mood, setMood] = useState("");
  const [retos, setRetos] = useState<any[]>([]);
  const [completados, setCompletados] = useState<number[]>([]);
  const [userId, setUserId] = useState<number | null>(null);

  const [cantidadMostrada, setCantidadMostrada] = useState(ITEMS);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================================
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      // 🔥 USUARIO REAL (CORRECTO)
      const userData = await AsyncStorage.getItem("currentUser");
      const rawId =
      (userData ? JSON.parse(userData)?.idUsuario : null) ??
      (await AsyncStorage.getItem("usuarioId")) ??
      (await AsyncStorage.getItem("idUsuario"));
      if (!rawId) {
        Alert.alert("Debes iniciar sesión");
        navigation.replace("Welcome");
        return;
      }
      const idUser = Number(rawId);
      setUserId(idUser);
      
      // 🔥 MOOD
      const moodStorage = await AsyncStorage.getItem("mood");

      if (!moodStorage) {
        setError("No se encontró emoción");
        return;
      }

      setMood(moodStorage);

      const idEmocion = EmocionToIdMap[moodStorage];

      if (!idEmocion) {
        setError("Emoción inválida");
        return;
      }

      // 🔥 RETOS
      const retosData = await getRetosByEmocion(idEmocion);
      setRetos(retosData);

      // 🔥 COMPLETADOS
      const completadosData = await getRetosCompletados(idUser);

      setCompletados(completadosData as number[]);

    } catch (err) {
      console.error(err);
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  // ================================
  const toggleReto = async (retoId: number) => {
  if (!userId) return;

  try {
    const isChecked = completados.includes(retoId);

    if (isChecked) {
      await EliminarRetoCompletado(userId, retoId);
    } else {
      await completarReto(userId, retoId);
    }

    // 🔥 RECARGAR DESDE BACKEND (CLAVE)
    const completadosData = await getRetosCompletados(userId);

    setCompletados(completadosData as number[]);

  } catch (err) {
    console.error(err);
    Alert.alert("Error", "No se pudo actualizar el reto");
  }
};

  // ================================
  const renderReto = (reto: any) => {
    const id = reto.idReto ?? reto.IdReto;
    const texto =
      reto.descripcion ?? reto.Descripcion ?? reto.titulo ?? "";

    const checked = completados.includes(id);

    return (
      <TouchableOpacity
        key={id}
        style={[styles.reto, checked && styles.retoCompletado]}
        onPress={() => toggleReto(id)}
      >
        <Text style={styles.texto}>{texto}</Text>
        <Text style={styles.check}>{checked ? "✅" : "⬜"}</Text>
      </TouchableOpacity>
    );
  };

  // ================================
  if (loading) {
    return (
      <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.center}>
        <ActivityIndicator size="large" color="white" />
        <Text style={{ color: "white" }}>Cargando retos...</Text>
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.center}>
        <Text style={{ color: "white" }}>{error}</Text>
      </LinearGradient>
    );
  }

  // ================================
  return (
    <LinearGradient colors={["#4facfe", "#00f2fe"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <ScrollView>

          <Text style={styles.title}>
            Retos para cuando te sientes {mood}
          </Text>

          <Text style={styles.subtitle}>
            Marca los que completes ✅
          </Text>

          {retos.slice(0, cantidadMostrada).map(renderReto)}

          {retos.length > ITEMS && (
            <TouchableOpacity
              onPress={() =>
                setCantidadMostrada(
                  cantidadMostrada >= retos.length
                    ? ITEMS
                    : cantidadMostrada + ITEMS
                )
              }
            >
              <Text style={styles.more}>
                {cantidadMostrada >= retos.length
                  ? "▲ Ver menos"
                  : "▼ Ver más"}
              </Text>
            </TouchableOpacity>
          )}

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ================================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: {
    fontSize: 22,
    color: "white",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    color: "white",
    textAlign: "center",
    marginBottom: 20,
  },

  reto: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  retoCompletado: {
    backgroundColor: "rgba(0,255,150,0.3)",
  },

  texto: {
    color: "white",
    flex: 1,
  },

  check: {
    fontSize: 18,
  },

  more: {
    color: "yellow",
    textAlign: "center",
    marginTop: 15,
  },
});
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  GuardarEmocionAPI,
  getHistorialEmociones,
} from "../services/ActionService";

export default function ActionScreen({ navigation, route }: any) {

  const { mood } = route.params;

  const [userId, setUserId] = useState<number | null>(null);

  const [showHistory, setShowHistory] = useState(false);
  const [historial, setHistorial] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // ============================
  // 🔥 CARGAR SESIÓN (UNA SOLA VEZ)
  // ============================
  useEffect(() => {
    cargarSesion();
  }, []);

  const cargarSesion = async () => {
    try {
      const userData = await AsyncStorage.getItem("currentUser");

      if (!userData) {
        Alert.alert("Sesión no válida");
        navigation.replace("Welcome");
        return;
      }

      const parsed = JSON.parse(userData);

      if (!parsed?.idUsuario) {
        Alert.alert("Sesión inválida");
        navigation.replace("Welcome");
        return;
      }

      setUserId(parsed.idUsuario);

    } catch {
      navigation.replace("Welcome");
    }
  };

  // ============================
  // 🔥 GUARDAR EMOCIÓN
  // ============================
  const guardarEmocion = async () => {
    if (!userId) return false;

    try {
      await GuardarEmocionAPI(userId, mood);
      return true;
    } catch {
      Alert.alert("Error", "No se pudo guardar la emoción");
      return false;
    }
  };

  // ============================
  // 🔥 NAVEGACIÓN
  // ============================
  const goPeliculas = async () => {
    const ok = await guardarEmocion();
    if (ok) navigation.navigate("Peliculas");
  };

  const goRetos = async () => {
    const ok = await guardarEmocion();
    if (ok) navigation.navigate("Retos");
  };

  // ============================
  // 🔥 HISTORIAL (MODAL)
  // ============================
  const abrirHistorial = async () => {
    if (!userId) return;

    setShowHistory(true);
    setLoadingHistory(true);

    try {
      const data = await getHistorialEmociones(userId);
      setHistorial(data);
    } catch {
      Alert.alert("Error", "No se pudo cargar historial");
    } finally {
      setLoadingHistory(false);
    }
  };

  // ============================
  // 🔥 LOGOUT
  // ============================
  const logout = async () => {
    await AsyncStorage.removeItem("currentUser");
    await AsyncStorage.removeItem("mood");

    navigation.replace("Welcome");
  };

  // ============================
  // UI
  // ============================
  return (
    <LinearGradient colors={["#003b72", "#00b9de"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>

        {/* LOGOUT */}
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.title}>¿Qué deseas hacer hoy?</Text>

          <Text style={styles.subtitle}>
            Basado en tu estado de ánimo 👇
          </Text>

          <Text style={styles.currentMood}>
            Tu emoción: {mood}
          </Text>

          {/* OPCIONES */}
          <View style={styles.optionsContainer}>

            <TouchableOpacity style={styles.option} onPress={goPeliculas}>
              <Text style={styles.optionText}>🎬 Películas y Series</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option} onPress={goRetos}>
              <Text style={styles.optionText}>💪 Retos</Text>
            </TouchableOpacity>

          </View>

          {/* BOTONES */}
          <View style={styles.bottomButtons}>

            <TouchableOpacity style={styles.historyButton} onPress={abrirHistorial}>
              <Text style={styles.historyText}>📊 Historial</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backText}>⬅ Volver</Text>
            </TouchableOpacity>

          </View>
        </View>

        {/* ============================
            🔥 MODAL HISTORIAL
        ============================ */}
        <Modal visible={showHistory} animationType="slide" transparent>
          <View style={styles.modal}>
            <View style={styles.box}>

              <Text style={styles.modalTitle}>
                📊 Historial emocional
              </Text>

              {loadingHistory ? (
                <ActivityIndicator size="large" />
              ) : historial.length === 0 ? (
                <Text>No hay registros aún</Text>
              ) : (
                <ScrollView style={{ maxHeight: 300 }}>
                  {historial.map((item, index) => (
                    <View key={index} style={styles.historyItem}>
                      <Text style={styles.historyEmotion}>
                        {item.nombreEmocion}
                      </Text>
                      <Text style={styles.historyDate}>
                        {new Date(item.fecha).toLocaleString()}
                      </Text>
                    </View>
                  ))}
                </ScrollView>
              )}

              <TouchableOpacity onPress={() => setShowHistory(false)}>
                <Text style={styles.closeModal}>Cerrar</Text>
              </TouchableOpacity>

            </View>
          </View>
        </Modal>

      </SafeAreaView>
    </LinearGradient>
  );
}

// ================================
// ESTILOS
// ================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  logoutButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "#3b82f6",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },

  logoutText: {
    color: "white",
    fontWeight: "bold",
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 14,
    color: "#eaf8ff",
    textAlign: "center",
  },

  currentMood: {
    marginTop: 15,
    color: "white",
    fontSize: 15,
  },

  optionsContainer: {
    flexDirection: "row",
    marginTop: 25,
  },

  option: {
    padding: 20,
    borderRadius: 12,
    marginHorizontal: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    width: 140,
    alignItems: "center",
  },

  optionText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "white",
  },

  bottomButtons: {
    flexDirection: "row",
    marginTop: 25,
    alignItems: "center",
  },

  historyButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginRight: 10,
  },

  historyText: {
    color: "white",
    fontWeight: "bold",
  },

  backButton: {
    borderWidth: 1,
    borderColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },

  backText: {
    color: "white",
  },

  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  box: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: "80%",
  },

  modalTitle: {
    fontSize: 20,
    marginBottom: 10,
    textAlign: "center",
  },

  historyItem: {
    marginBottom: 10,
  },

  historyEmotion: {
    fontWeight: "bold",
  },

  historyDate: {
    fontSize: 12,
    color: "#555",
  },

  closeModal: {
    textAlign: "center",
    marginTop: 15,
    color: "red",
    fontWeight: "bold",
  },
});
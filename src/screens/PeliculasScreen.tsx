import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  Linking // 🔥 IMPORTANTE
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { getContenidoByEmocion } from "../services/peliculas";

// ================================
// MAPA EMOCIONES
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

const ITEMS_VISIBLE = 3;

// ================================
// NORMALIZAR DATOS
// ================================
function normalizar(item: any) {
  return {
    idContenido: item.idContenido ?? item.IdContenido ?? item.id ?? item.Id,
    titulo:
      item.titulo ??
      item.Titulo ??
      item.tituloContenido ??
      item.TituloContenido ??
      "",
    descripcion: item.descripcion ?? item.Descripcion ?? "",
    imagenUrl:
      item.imagenUrl ?? item.ImagenUrl ?? item.imagen ?? item.Imagen ?? "",
    trailerUrl:
      item.trailerUrl ??
      item.TrailerUrl ??
      item.trailer ??
      item.Trailer ??
      "",
    tipo: item.tipo ?? item.Tipo ?? "",
  };
}

// ================================
// COMPONENTE
// ================================
export default function PeliculasScreen({ navigation }: any) {
  const [mood, setMood] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [series, setSeries] = useState<any[]>([]);

  const [moviesShown, setMoviesShown] = useState(ITEMS_VISIBLE);
  const [seriesShown, setSeriesShown] = useState(ITEMS_VISIBLE);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================================
  // CARGA INICIAL
  // ================================
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      // 🔥 USUARIO
      const userData = await AsyncStorage.getItem("currentUser");

      if (!userData) {
        Alert.alert("Sesión no encontrada");
        navigation.replace("Welcome");
        return;
      }

      const parsedUser = JSON.parse(userData);

      if (!parsedUser?.idUsuario) {
        Alert.alert("Sesión inválida");
        navigation.replace("Welcome");
        return;
      }

      // 🔥 MOOD
      const moodStorage = await AsyncStorage.getItem("mood");

      if (!moodStorage) {
        setError("No se encontró emoción.");
        return;
      }

      setMood(moodStorage);

      const idEmocion = EmocionToIdMap[moodStorage];

      if (!idEmocion) {
        setError("Emoción no válida");
        return;
      }

      // 🔥 API
      const contenidos = await getContenidoByEmocion(idEmocion);
      const normalizados = contenidos.map(normalizar);

      setMovies(
        normalizados.filter((c: any) =>
          c.tipo.toLowerCase().includes("pel")
        )
      );

      setSeries(
        normalizados.filter((c: any) =>
          c.tipo.toLowerCase().includes("ser")
        )
      );

    } catch (err) {
      console.error(err);
      setError("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // TRAILER (CORRECTO)
  // ================================
  const openTrailer = (url: string) => {
    if (!url) {
      Alert.alert("Trailer no disponible");
      return;
    }

    Linking.openURL(url); // 🔥 SOLO ESTO
  };

  // ================================
  // CARD
  // ================================
  const renderCard = (item: any) => (
    <View key={item.idContenido} style={styles.card}>
      <Image source={{ uri: item.imagenUrl }} style={styles.image} />

      <Text style={styles.titleCard}>{item.titulo}</Text>

      <Text style={styles.desc} numberOfLines={3}>
        {item.descripcion}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => openTrailer(item.trailerUrl)}
      >
        <Text style={styles.buttonText}>▶ Ver Trailer</Text>
      </TouchableOpacity>
    </View>
  );
  
  const renderVerMas = (
  total: number,
  shown: number,
  setShown: (n: number) => void
) => {
  if (total <= ITEMS_VISIBLE) return null;

  return (
    <TouchableOpacity
      onPress={() =>
        setShown(shown >= total ? ITEMS_VISIBLE : shown + ITEMS_VISIBLE)
      }
    >
      <Text style={styles.more}>
        {shown >= total ? "▲ Ver menos" : "▼ Ver más"}
      </Text>
    </TouchableOpacity>
  );
};

  // ================================
  // LOADING
  // ================================
  if (loading) {
    return (
      <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.centered}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </LinearGradient>
    );
  }

  // ================================
  // ERROR
  // ================================
  if (error) {
    return (
      <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadData}>
          <Text style={styles.buttonText}>Reintentar</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  // ================================
  // UI
  // ================================
  return (
    <LinearGradient colors={["#4facfe", "#00f2fe"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <ScrollView>

          <Text style={styles.mainTitle}>
            Recomendaciones para: {mood}
          </Text>

          <Text style={styles.section}>🎬 Películas</Text>
{movies.slice(0, moviesShown).map(renderCard)}
{renderVerMas(movies.length, moviesShown, setMoviesShown)}

<Text style={styles.section}>📺 Series</Text>
{series.slice(0, seriesShown).map(renderCard)}
{renderVerMas(series.length, seriesShown, setSeriesShown)}

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ================================
// ESTILOS
// ================================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },

  centered: { flex: 1, justifyContent: "center", alignItems: "center" },

  mainTitle: {
    fontSize: 22,
    color: "white",
    textAlign: "center",
    marginVertical: 15,
  },

  section: {
    color: "white",
    fontSize: 18,
    marginVertical: 10,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  image: {
    height: 180,
    borderRadius: 10,
  },

  titleCard: {
    color: "white",
    fontSize: 16,
    marginTop: 5,
  },

  desc: {
    color: "white",
    fontSize: 12,
  },

  button: {
    backgroundColor: "#ff4444",
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
  },

  buttonText: { color: "white", textAlign: "center" },

  loadingText: { color: "white", marginTop: 10 },

  errorText: { color: "white", marginBottom: 10 },

  retryButton: {
    backgroundColor: "#ff4444",
    padding: 10,
    borderRadius: 10,
  },
  more: {
  color: "yellow",
  textAlign: "center",
  marginVertical: 10,
},
});
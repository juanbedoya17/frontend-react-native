import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";


type WelcomeScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, "Welcome">;

type Props = {
  navigation: WelcomeScreenNavigationProp;
};

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <LinearGradient colors={['#4eaafb', '#00eaf6']} style={styles.container}>
      
      <Text style={styles.title}>🌤️ Bienvenido a <Text style={styles.highlight}>MoodUp</Text>
      </Text>
      <Text style={styles.subtitle}>
        Explora, expresa y equilibra tus emociones 💙
      </Text>

      <View style={styles.cardsContainer}>
        
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.icon}>🔐</Text>
          <Text style={styles.cardTitle}>Iniciar Sesión</Text>
          <Text style={styles.cardText}>
            Accede a tu cuenta para continuar tu viaje emocional
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.icon}>🌱</Text>
          <Text style={styles.cardTitle}>Registrarse</Text>
          <Text style={styles.cardText}>
            Crea tu cuenta y comienza a mejorar tu bienestar hoy
          </Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.footer}>
        Hecho con 💖 por el equipo MoodUp © 2026
      </Text>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  alignItems: "center",
  justifyContent: "center",
  padding: 20
},
highlight: {
  color: "#ffcc70"
},
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white"
  },

  subtitle: {
    color: "#eaf8ff",
    marginBottom: 40,
    marginTop: 5,
    textAlign: "center"
  },

  cardsContainer: {
    width: "100%",
    gap: 20
  },
  card: {
  backgroundColor: "#00f1fe94",
  padding: 25,
  borderRadius: 15,
  marginBottom: 20,
  alignItems: "center",



  shadowColor: "#000",
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.25,
  shadowRadius: 5,
  },

  icon: {
    fontSize: 32,
    marginBottom: 10
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white"
  },

  cardText: {
    textAlign: "center",
    color: "#eaf8ff",
    marginTop: 5
  },

  footer: {
    position: "absolute",
    bottom: 50,
    color: "white",
    fontSize: 12
  }
});
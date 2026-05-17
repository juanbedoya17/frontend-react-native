import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginUser } from "../services/login";

type LoginScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, "Login">;

type Props = {
  navigation: LoginScreenNavigationProp;
};

export default function LoginScreen({ route, navigation }: any) {
  const user = route?.params?.user;

  console.log(user);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
 
const handleLogin = async () => {
  try {
    const data = await LoginUser(email, password);

    const userId = data.idUsuario;

    if (!userId) {
      alert("Error: No se pudo obtener el ID del usuario");
      return;
    }

    // 🔥 GUARDAR SESIÓN (CLAVE)
    await AsyncStorage.setItem("currentUser", JSON.stringify(data));

    alert("👋 ¡Bienvenido! Ahora selecciona cómo te sientes.");

    navigation.navigate("Mood");

  } catch (error: any) {
    alert(error.message);
  }
};

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>

          <Text style={styles.title}>💫 Inicio De Sesión</Text>

          <Text style={styles.label}>Correo electrónico:</Text>
          <TextInput
            style={styles.input}
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Contraseña:</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholderTextColor="#666"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
            >
              {/* <Text style={styles.showText}>
                {showPassword ? "Ocultar" : "Mostrar"}
              </Text> */}
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.button, { backgroundColor: isPressed ? "#0059ac" : "#3b82f6" }]} 
          onPress={handleLogin} 
          onPressIn={() => setIsPressed(true)} 
          onPressOut={() => setIsPressed(false)}>

            <Text style={styles.buttonText}>Iniciar Sesión 🚀</Text>

          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Register")}
          >
            <Text style={styles.registerText}>
              ¿No tienes cuenta? <Text style={styles.registerLink}>Regístrate</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    padding: 25,
    borderRadius: 20
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 25
  },

  label: {
    color: "white",
    marginBottom: 6,
    marginTop: 10
  },

  input: {
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 10
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 12
  },

  showText: {
    color: "#0088ff",
    fontWeight: "bold"
  },

  button: {
    padding: 14,
    borderRadius: 10,
    marginTop: 25,
    alignItems: "center"
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  },

  registerText: {
    marginTop: 20,
    textAlign: "center",
    color: "white"
  },

  registerLink: {
    fontWeight: "bold",
    textDecorationLine: "underline"
  }

});
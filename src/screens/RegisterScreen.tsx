import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { LinearGradient } from "expo-linear-gradient";
import { RegisterUser } from "../services/registro";

type RegisterScreenNavigationProp =
  NativeStackNavigationProp<RootStackParamList, "Register">;

type Props = {
  navigation: RegisterScreenNavigationProp;
};

export default function RegisterScreen({ navigation }: Props) {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleRegister = async () => {
  try {
    const data = await RegisterUser(username, email, password);
    alert("✅ Registro exitoso. ¡Ahora inicia sesión!");
    navigation.navigate("Login");

} catch (error: any) {
    console.error(error);
    const mensaje = error?.message || "Error desconocido";
    
    if (mensaje.includes("already") || mensaje.includes("duplicate") || mensaje.includes("unique") || mensaje.includes("Correo")) {
        alert("❌ Este correo ya está registrado. Intenta con otro.");
    } else {
        alert("❌ Error al registrarse. Intenta de nuevo.");
    }
}
};

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={{ flex: 1 }}
    >
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>💫 Registro de Usuario</Text>

        <Text style={styles.label}>Nombre de usuario:</Text>
        <TextInput
          style={styles.input}
          placeholderTextColor="#666"
          value={username}
          onChangeText={setUsername}
        />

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
          onPress={handleRegister} 
          onPressIn={() => setIsPressed(true)} 
          onPressOut={() => setIsPressed(false)}>

          <Text style={styles.buttonText}>Registrarse 🚀</Text>

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.registerText} onPress={() => navigation.navigate("Login")}>
            ¿Ya tienes cuenta? <Text style={styles.registerLink}>Inicia sesión</Text>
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
    justifyContent: "center",
    alignItems: "center",
    padding: 20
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
    color: "#3b82f6",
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
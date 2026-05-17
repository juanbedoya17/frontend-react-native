import React, { useState, useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  Animated, Dimensions, Modal, Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BlurView } from "expo-blur"; // ✅ agregado (faltaba)

import { saveMood, getMood } from "../services/MoodService";
import { GuardarEmocionAPI } from "../services/ActionService";

export default function MoodScreen({ navigation, route }: any) {

  const user = route?.params?.user;

  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [lastMood, setLastMood] = useState<string | null>(null);
  const [date, setDate] = useState("");

  const [phrase, setPhrase] = useState("");
  const [emojis, setEmojis] = useState<any[]>([]);

  const [showWizard, setShowWizard] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const [energy, setEnergy] = useState("Alta");
  const [body, setBody] = useState("Relajado");
  const [mind, setMind] = useState("Tranquila");

  const [resultMood, setResultMood] = useState("");

  const [isPressed, setIsPressed] = useState(false); // ✅ agregado (faltaba)

  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const { height } = Dimensions.get("window");

  const emojiList = ["😃","😔","🤯","😴","😍","😐","😠","😎","🤒","✨"];

  const phrases = [
    "Hoy puede ser un gran día 🌟",
    "Respira... todo va a estar bien ✨",
    "Tu emoción no te define 💛",
    "Paso a paso, todo se logra 💪"
  ];

  const moods = [
    { emoji: "😃", label: "Feliz" },
    { emoji: "😔", label: "Triste" },
    { emoji: "🤯", label: "Estresado" },
    { emoji: "😴", label: "Cansado" },
    { emoji: "😎", label: "Motivado" },
    { emoji: "😡", label: "Irritado" },
    { emoji: "😐", label: "Neutral" },
    { emoji: "😟", label: "Ansioso" },
    { emoji: "✨", label: "Inspirado" },
    { emoji: "😍", label: "Emocionado" }
  ];

  useEffect(() => {
    loadData();

    const generated: any[] = [];

    for (let i = 0; i < 20; i++) {
      const anim = new Animated.Value(height);

      Animated.loop(
        Animated.timing(anim, {
          toValue: -50,
          duration: 8000 + Math.random() * 5000,
          useNativeDriver: true
        })
      ).start();

      generated.push({
        id: i,
        emoji: emojiList[Math.floor(Math.random() * emojiList.length)],
        left: Math.random() * 100 + "%",
        anim
      });
    }

    setEmojis(generated);
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  }, []);

  const loadData = async () => {
    const mood = await getMood();
    setLastMood(mood);
    setDate(new Date().toLocaleDateString());
  };

  const handleSelectMood = async (mood: string) => {
    setSelectedMood(mood);
    await saveMood(mood);
  };

  const handleContinue = async () => {
    if (!selectedMood) {
      Alert.alert("Selecciona una emoción");
      return;
    }

    try {
      const userData = await AsyncStorage.getItem("currentUser");

      if (!userData) {
        Alert.alert("Sesión inválida");
        navigation.replace("Welcome");
        return;
      }

      const parsed = JSON.parse(userData);

      if (!parsed?.idUsuario) {
        Alert.alert("Sesión inválida");
        return;
      }

      await GuardarEmocionAPI(parsed.idUsuario, selectedMood);

      navigation.navigate("Action", {
        mood: selectedMood,
        user: parsed
      });

    } catch (err) {
      console.error(err);
      Alert.alert("Error al continuar");
    }
  };

  const handleWizard = async () => {
    let moodName = "Neutral";

    if (energy === "Alta" && mind === "Motivada") moodName = "Motivado";
    else if (energy === "Alta" && mind === "Tranquila") moodName = "Emocionado";
    else if (energy === "Alta" && mind === "Preocupada") moodName = "Ansioso";
    else if (energy === "Alta" && mind === "Irritada") moodName = "Irritado";
    else if (energy === "Alta" && body === "Tenso") moodName = "Estresado";

    else if (energy === "Normal" && mind === "Motivada") moodName = "Inspirado";
    else if (energy === "Normal" && mind === "Tranquila") moodName = "Feliz";
    else if (energy === "Normal" && mind === "Preocupada") moodName = "Ansioso";
    else if (energy === "Normal" && mind === "Triste") moodName = "Triste";
    else if (energy === "Normal" && mind === "Irritada") moodName = "Irritado";
    else if (energy === "Normal" && body === "Tenso") moodName = "Estresado";

    else if (energy === "Baja" && mind === "Triste") moodName = "Triste";
    else if (energy === "Baja" && mind === "Preocupada") moodName = "Ansioso";
    else if (energy === "Baja" && mind === "Motivada") moodName = "Inspirado";
    else if (energy === "Baja" && mind === "Irritada") moodName = "Irritado";
    else if (energy === "Baja" && body === "Pesado") moodName = "Cansado";

    setResultMood(moodName);
    setSelectedMood(moodName);

    await saveMood(moodName);

    setShowWizard(false);
    setShowResult(true);
  };

  return (
    <LinearGradient colors={['#7F7FD5','#86A8E7','#91EAE4']} style={{ flex: 1 }}>

      {emojis.map((item) => (
        <Animated.Text
          key={item.id}
          style={[
            styles.floatingEmoji,
            {
              left: item.left,
              transform: [{ translateY: item.anim }]
            }
          ]}
        >
          {item.emoji}
        </Animated.Text>
      ))}

      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>¿Cómo te sientes hoy?</Text>
        <Text style={styles.phrase}>{phrase}</Text>

        <View style={styles.grid}>
          {moods.map((mood, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.moodCard,
                selectedMood === mood.label && styles.selectedMood
              ]}
              onPress={async () => {
                setSelectedMood(mood.label);
                await saveMood(mood.label); // ✅ corregido
                alert(`Seleccionaste: ${mood.label}`); // ✅ corregido
                const random = phrases[Math.floor(Math.random() * phrases.length)];
                setPhrase(random);
              }}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text style={styles.moodText}>{mood.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            { backgroundColor: isPressed ? "#0059ac" : "#3b82f6" }
          ]}
          onPress={handleContinue}
          onPressIn={() => setIsPressed(true)}
          onPressOut={() => setIsPressed(false)}
        >
          <Text style={styles.continue}>Continuar ➜</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            scaleAnim.setValue(0.8);
            setShowWizard(true);

            Animated.spring(scaleAnim, {
              toValue: 1,
              useNativeDriver: true
            }).start();
          }}
        >
          <Text style={styles.helpText}>¿No sabes cómo te sientes?</Text>
        </TouchableOpacity>

      </SafeAreaView>

      <Modal visible={showWizard} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFill} />
          <Animated.View style={[styles.modalBox, { transform: [{ scale: scaleAnim }] }]}>

            <Text style={styles.title}>¿No sabes cómo te sientes? 💭</Text>

            <Text>Energía</Text>
            <Picker selectedValue={energy} onValueChange={setEnergy}>
              <Picker.Item label="Alta ⚡" value="Alta" />
              <Picker.Item label="Normal 🙂" value="Normal" />
              <Picker.Item label="Baja 😴" value="Baja" />
            </Picker>

            <Text>Cuerpo</Text>
            <Picker selectedValue={body} onValueChange={setBody}>
              <Picker.Item label="Relajado 😌" value="Relajado" />
              <Picker.Item label="Tenso 😣" value="Tenso" />
              <Picker.Item label="Nervioso 😰" value="Nervioso" />
            </Picker>

            <Text>Mente</Text>
            <Picker selectedValue={mind} onValueChange={setMind}>
              <Picker.Item label="Tranquila 🌿" value="Tranquila" />
              <Picker.Item label="Preocupada 🤯" value="Preocupada" />
              <Picker.Item label="Triste 😔" value="Triste" />
              <Picker.Item label="Motivada 😎" value="Motivada" />
            </Picker>

            <TouchableOpacity onPress={handleWizard}>
              <Text style={styles.continueText}>Descubrir emoción</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowWizard(false)}>
              <Text style={styles.backText}>Cerrar ✖️</Text>
            </TouchableOpacity>

          </Animated.View>
        </View>
      </Modal>

      <Modal visible={showResult} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFill} />
          <View style={styles.modalBox}>
            <Text style={{ fontSize: 25 }}>✨</Text>
            <Text style={styles.title}>Te sientes {resultMood}</Text>

            <TouchableOpacity onPress={() => setShowResult(false)}>
              <Text style={styles.continueText}>Continuar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    margin: 20,
    textAlign: "center"
  },

  grid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center"
  },

  moodCard: {
    width: "28%",
    aspectRatio: 1,
    backgroundColor: "white",
    margin: 8,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5
  },

  selectedMood: {
    backgroundColor: "#c7f0ff",
    borderWidth: 2,
    borderColor: "#0096c7"
  },

  emoji: {
    fontSize: 35
  },

  moodText: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: "bold"
  },

  continueButton: {
    marginTop: 30,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12
  },

  continueText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    margin: 10
  },

  continue: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    margin: 3
  },

  helpText: {
    marginTop: 10,
    color: "white",
    textDecorationLine: "underline"
  },

  phrase: {
    marginTop: 20,
    color: "#fff",
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
    paddingHorizontal: 10,
    marginBottom: 20
  },

  floatingEmoji: {
    position: "absolute",
    fontSize: 20,
    opacity: 0.3
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)"
  },
    
  modalBox: {
    width: "85%",
    padding: 25,
    borderRadius: 20,

    backgroundColor: "rgba(255, 255, 255, 0.65)",
    borderWidth: 1,
    borderColor: "#0096c7",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    color: "#1f2937"
  },

  backText: {
    marginTop: 10,
    color: "#ef4444",
    textAlign: "center",
    fontWeight: "bold"
  }
});
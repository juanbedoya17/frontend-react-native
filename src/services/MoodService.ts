import AsyncStorage from "@react-native-async-storage/async-storage";

const MOOD_KEY = "mood";
const HISTORY_KEY = "mood_history";

export const saveMood = async (mood: string) => {
  await AsyncStorage.setItem(MOOD_KEY, mood);

  const history = await getHistory();

  const newEntry = {
    mood,
    date: new Date().toISOString()
  };

  const updated = [newEntry, ...history];

  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
};

export const getMood = async () => {
  return await AsyncStorage.getItem(MOOD_KEY);
};

export const getHistory = async () => {
  const data = await AsyncStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
};
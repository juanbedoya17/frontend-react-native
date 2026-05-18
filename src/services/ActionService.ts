import { API_BASE_URL } from "../types/constants";
const EmocionToIdMap: any = {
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

export const GuardarEmocionAPI = async (userId: number, mood: string) => {
    const idEmocion = EmocionToIdMap[mood];
    await fetch(`${API_BASE_URL}/api/RegistroEmociones`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            idUsuario: userId,
            idEmocion: idEmocion,
        }),
    });
};

export const getHistorialEmociones = async (userId: number) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/RegistroEmociones/historial/${userId}`
    );

    if (!response.ok) {
      console.error("Error historial");
      return [];
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
    return [];
  }
};
import { API_BASE_URL } from "../types/constants";

export const getContenidoByEmocion = async (idEmocion: number) => {
  const response = await fetch(`${API_BASE_URL}/api/Contenido/Emocion/${idEmocion}`);
    if (!response.ok) {
        throw new Error("Error al obtener el contenido");
    }return await response.json();
};

export const getCalificacion = async (userId: number, contenidoId: number) => {
    const response = await fetch(`${API_BASE_URL}/api/CalificacionContenido/usuario/${userId}&contenidoId=${contenidoId}`);
    if (!response.ok) {
        throw new Error("Error al obtener la calificación");
    }
    return await response.json();
};

export const saveCalificacion = async (data: any) => {
    await fetch(`${API_BASE_URL}/api/CalificacionContenido`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
};

export const deleteCalificacion = async (userId: number, contenidoId: number) => {
  await fetch(`${API_BASE_URL}/api/CalificacionContenido/borrar?usuarioId=${userId}&contenidoId=${contenidoId}`, {
    method: "DELETE"
  });
};
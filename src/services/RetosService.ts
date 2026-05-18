import { use } from "react";
import { API_BASE_URL } from "../types/constants";

export const getRetosByEmocion = async (id: number) => {
    const res = await fetch(`${API_BASE_URL}/api/Retos/emocion/${id}`);
    return await res.json();
}

export const getRetosCompletados = async (userId: number) => {
    const res = await fetch(`${API_BASE_URL}/api/RetosCompletados/usuario/${userId}`);
    return await res.json();
}

export const completarReto = async (userId: number, retoId: number) => {
    await fetch(`${API_BASE_URL}/api/RetosCompletados`, {
        method: "POST",
        headers : {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(
            { 
                idUsuario: userId, 
                idReto: retoId }
        )
    });
}

export const EliminarRetoCompletado = async (userId: number, retoId: number) => {
    await fetch(`${API_BASE_URL}/api/RetosCompletados/usuario/${userId}/reto/${retoId}`, {
        method: "DELETE"
    });
}
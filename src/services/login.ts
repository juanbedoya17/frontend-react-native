import { API_BASE_URL } from "../types/constants";

export const LoginUser = async (email: string, password: string) => {
  const UsuarioLoginDTO = { email, password };

  const response = await fetch( `${API_BASE_URL}/api/Usuarios/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(UsuarioLoginDTO),
  });

  const data = await response.json();

  // 🔥 VALIDACIÓN CORRECTA
  if (!data.ok) {
    throw new Error(data.mensaje || "Error al iniciar sesión");
  }

  return data;
};
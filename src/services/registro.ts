import { API_BASE_URL } from "../types/constants";


export const RegisterUser = async (username: string, email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/api/Usuarios/registro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, email, password })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }

  return response.json();
};

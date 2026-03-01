
import { ILoginBody } from "../types/usuario";
import { ILoginResponse } from "../types/usuario";
const apiBase = process.env.NEXT_PUBLIC_API_BASE;
export const loginUser = async (body: ILoginBody): Promise<ILoginResponse> => {
  const url = `${apiBase}/signin`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const text = await response.text();

  let data: ILoginResponse;
  try {
    data = JSON.parse(text);
  } catch {
    console.error("Respuesta inválida del servidor:", text);
    throw new Error("El servidor no respondió JSON válido");
  }

 

  return data;
};
import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1';

const authHttp = axios.create({ baseURL: BASE, headers: { 'Content-Type': 'application/json' } });

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  user: { id: string; username: string; rol: string; clienteId: string | null };
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const { data } = await authHttp.post('/auth/login', { username, password });
  return data.data ?? data;
}

export async function refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
  const { data } = await authHttp.post('/auth/refresh', { refreshToken });
  return data.data ?? data;
}

export async function logout(refreshToken: string): Promise<void> {
  await authHttp.post('/auth/logout', { refreshToken }).catch(() => {});
}

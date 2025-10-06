import axios from "axios";

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface UserInput {
  name: string;
  email: string;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4010",
  headers: { "Content-Type": "application/json" },
});

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>("/users");
  return res.data;
};

export const getUser = async (id: string): Promise<User> => {
  const res = await api.get<User>(`/users/${id}`);
  return res.data;
};

export const createUser = async (payload: UserInput): Promise<User> => {
  const res = await api.post<User>("/users", payload);
  return res.data;
};

export const updateUser = async (id: string, payload: UserInput): Promise<User> => {
  const res = await api.put<User>(`/users/${id}`, payload);
  return res.data;
};

export const deleteUser = async (id: string): Promise<void> => {
  await api.delete(`/users/${id}`);
};
import axios from "axios";
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4010",
  headers: { "Content-Type": "application/json" },
});

export const getUsers = async (): Promise<User[]> => {
  const res = await api.get<User[]>("/users");
  return res.data;
};

export const createUser = async (payload: {
  name: string;
  email: string;
}): Promise<User> => {
  const res = await api.post<User>("/users", payload);
  return res.data;
};

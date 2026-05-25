import type { Land } from "../types/types";
import api from "./axios";

export const getLands = async (): Promise<Land[]> => {
  const response = await api.get<Land[]>("/lands");
  return response.data;
};

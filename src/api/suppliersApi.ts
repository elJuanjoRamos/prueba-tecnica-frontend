import type { Supplier } from "../types/types";
import api from "./axios";


export const getSuppliers = async (): Promise<Supplier[]> => {
  const response = await api.get<Supplier[]>("/suppliers");
  return response.data;
};

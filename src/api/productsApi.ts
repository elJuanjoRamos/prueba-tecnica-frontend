import type { Product } from "../types/types";
import api from "./axios";


export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>("/products");
  return response.data;
};
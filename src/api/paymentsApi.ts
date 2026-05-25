import type { WeeklyPaymentSummary } from "../types/types";
import api from "./axios";

export const getWeeklyPayments = async (year: string, week: string): Promise<WeeklyPaymentSummary> => {
  const response = await api.get<WeeklyPaymentSummary>(`/payments/${week}/${year}`);
  return response.data;
};

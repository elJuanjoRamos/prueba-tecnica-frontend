import api from "./axios";
import type { Ticket } from "../types/types";

export const getTickets = async (): Promise<Ticket[]> => {
  const response = await api.get<Ticket[]>("/tickets");
  return response.data;
};

export const getTicketById = async (id: string): Promise<Ticket> => {
  const response = await api.get<Ticket>(`/tickets/${id}`);
  return response.data;
};

export const importTickets = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/import", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteTicket = async (id: number) => {
  const response = await api.delete(`/tickets/${id}`);
  return response.data;
};


export const updateTicket = async (
  id: string,
  data: {
    code: string;
    date: string;
    supplierId: number;
    landId: number;
  }
) => {
  const response = await api.put(`/tickets/${id}`, data);
  return response.data;
};


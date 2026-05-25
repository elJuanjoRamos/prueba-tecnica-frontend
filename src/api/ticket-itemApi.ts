import api from "./axios";

export const createTicketItem = async (
  ticketId: number,
  data: {
    productId: number;
    totalQty: number;
    price: number;
  }
) => {
  const response = await api.post(`/ticket-items/${ticketId}/items`, data);
  return response.data;
};

export const updateTicketItem = async (
  id: number,
  data: {
    productId: number;
    totalQty: number;
    price: number;
  }
) => {
  const response = await api.put(`/ticket-items/${id}`, data);
  return response.data;
};

export const deleteTicketItem = async (id: number) => {
  const response = await api.delete(`/ticket-items/${id}`);
  return response.data;
};
export interface Supplier {
  id: number;
  name: string;
  code: string;
}

export interface Land {
  id: number;
  name: string;
  code: string
}

export interface Product {
  id: number;
  name: string;
  code: string;
}

export interface TicketItem {
  id: number;
  totalQty: number;
  price: number;
  total: number;
  product?: Product;
}

export interface Ticket {
  id: number;
  code: string;
  date: string;
  updatedAt: string;
  createdAt: string
  total: any;
  supplier?: Supplier;
  land?: Land;
  items?: TicketItem[];
}



export interface WeeklyPaymentSupplier {
  supplier: Supplier;
  tickets: Ticket[];
  total: number;
}

export interface WeeklyPaymentSummary {
  year: number;
  week: number;
  startDate: string;
  endDate: string;
  total: number;
  suppliers: WeeklyPaymentSupplier[];
}
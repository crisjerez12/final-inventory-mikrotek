// FIX: Removed `import type { User } from './types.ts';` to fix a circular dependency where the file was importing a type it defines itself.
export type Item = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export type Transaction = {
  id: number;
  itemId: number;
  itemName: string;
  quantity: number;
  customerName: string;
  invoiceNumber?: string;
  date: string; // YYYY-MM-DD
};

export type User = {
    id: number;
    username: string;
    password?: string; // Password should be optional for display
    role: 'admin' | 'user';
};
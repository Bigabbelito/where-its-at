import { create } from 'zustand';
import type { CartItem, EventData, OrderResult, Ticket } from '../types';

function generateTicketId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = '';
  for (let i = 0; i < 5; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

function generateSection(): string {
  const sections = ['A', 'B', 'C', 'D', 'E', 'F'];
  return sections[Math.floor(Math.random() * sections.length)];
}

function generateStartingSeat(): number {
  return Math.floor(Math.random() * 200) + 1;
}

interface CartState {
  items: CartItem[];
  orderResult: OrderResult | null;
  addToCart: (event: EventData, quantity: number) => void;
  removeFromCart: (eventId: string) => void;
  updateQuantity: (eventId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalTickets: () => number;
  submitOrder: () => void;
  clearOrder: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  orderResult: null,

  addToCart: (event: EventData, quantity: number) => {
    const { items } = get();
    const existingIndex = items.findIndex((item) => item.event.id === event.id);

    if (existingIndex >= 0) {
      const updated = [...items];
      updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + quantity };
      set({ items: updated });
    } else {
      set({ items: [...items, { event, quantity }] });
    }
  },

  removeFromCart: (eventId: string) => {
    set({ items: get().items.filter((item) => item.event.id !== eventId) });
  },

  updateQuantity: (eventId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(eventId);
      return;
    }
    const updated = get().items.map((item) =>
      item.event.id === eventId ? { ...item, quantity } : item
    );
    set({ items: updated });
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => sum + item.event.price * item.quantity, 0);
  },

  getTotalTickets: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  submitOrder: () => {
    const { items } = get();
    const tickets: Ticket[] = [];

    for (const item of items) {
      const section = generateSection();
      const startSeat = generateStartingSeat();

      for (let i = 0; i < item.quantity; i++) {
        tickets.push({
          ticketId: generateTicketId(),
          eventName: item.event.name,
          where: item.event.where,
          when: item.event.when,
          section,
          seat: startSeat + i,
        });
      }
    }

    set({ orderResult: { tickets }, items: [] });
  },

  clearOrder: () => set({ orderResult: null }),
}));

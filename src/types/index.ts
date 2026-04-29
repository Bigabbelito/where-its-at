export interface EventWhen {
  date: string;
  from: string;
  to: string;
}

export interface EventData {
  id: string;
  name: string;
  price: number;
  where: string;
  when: EventWhen;
}

export interface CartItem {
  event: EventData;
  quantity: number;
}

export interface Ticket {
  ticketId: string;
  eventName: string;
  where: string;
  when: EventWhen;
  section: string;
  seat: number;
}

export interface OrderResult {
  tickets: Ticket[];
}

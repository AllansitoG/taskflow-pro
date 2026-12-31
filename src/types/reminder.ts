export interface Reminder {
  id: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  title: string;
  done: boolean;
  notified?: boolean;
}

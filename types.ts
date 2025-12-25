
export interface ItineraryItem {
  time?: string;
  activity: string;
  note?: string;
  link?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  title: string;
  items: ItineraryItem[];
  tasks?: string[];
  locationQuery: string;
}

export interface HotelInfo {
  dates: string;
  name: string;
  location: string;
  tag: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  image: string; // base64 string
  rawNotes: string;
  aiReflection: string;
  timestamp: number;
}

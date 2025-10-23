export interface BookingFormData {
  eventType: string;
  location: string;
  date: string;
  guests: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  type: string;
  icon: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface NotificationState {
  show: boolean;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface ModalState {
  show: boolean;
  eventTitle: string;
}

export type EventType = 'concert' | 'theater' | 'sports' | 'conference' | 'workshop';

export interface FormErrors {
  eventType?: string;
  location?: string;
  date?: string;
  guests?: string;
}

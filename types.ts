
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
}

export interface TrackingStep {
  date: string;
  status: string;
  location: string;
  completed: boolean;
}

export enum Page {
  Home = 'home',
  Services = 'services',
  Products = 'products',
  Tracking = 'tracking',
  Contact = 'contact',
  AI_Assistant = 'ai_assistant'
}

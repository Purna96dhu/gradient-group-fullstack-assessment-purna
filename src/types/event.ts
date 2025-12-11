export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  imageUrl: string;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  description: string;
  speaker?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface EventData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  location: string;
  introduction: {
    headline: string;
    description: string;
  };
  details: {
    venue: string;
    address: string;
    dresscode: string;
    description: string;
  };
  agenda: AgendaItem[];
  speakers: Speaker[];
  faqs: FAQ[];
  heroImage: string;
}

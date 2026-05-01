
export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
};

export type Project = {
  id: string;
  name: string;
  code: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
};

export type Theme = 'dark' | 'light';

export interface AppState {
  currentProject: Project | null;
  projects: Project[];
  theme: Theme;
}

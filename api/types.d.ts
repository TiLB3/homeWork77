export interface Message {
  message: string;
  author: string;
  image: string | null;
  id: string;
}

export interface MessageMutation {
  message: string;
  author: string;
  image: string | null;
}
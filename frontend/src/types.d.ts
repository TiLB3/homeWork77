interface Message {
  id: string;
  message: string;
  author: string;
  image: string | null;
}

interface MessageMutation {
  message: string;
  author?: string;
  image?: string | null;
}
interface Message {
  message: string;
  author: string;
  image: string | null;
  id: string;
}

interface MessageMutation {
  message: string;
  author: string;
  image: string | null;
}
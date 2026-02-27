import {Box, Typography} from "@mui/material";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {
  fetchMessages,
  getALlMessages,
  getALlMessagesLoading
} from "../../features/messages/messageSlice.ts";
import Spinner from "../UI/Spinner/Spinner.tsx";
import MessageCard from "./MessageCard/MessageCard.tsx";
import {useEffect} from "react";

const MessagesCards = () => {
  const messages = useAppSelector(getALlMessages);
  const loading = useAppSelector(getALlMessagesLoading);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMessages());
  }, [dispatch]);

  return (
    <Box sx={{display: 'grid', gap: 2, gridTemplateColumns: 'repeat(4, 1fr)'}}>
      {loading && <Spinner isLoading={loading} />}
      {messages.length > 0 && !loading
        ?
        messages.map((message) => (
          <MessageCard key={message.id} message={message.message} author={message.author} image={message.image} />
        ))
        :
        <Typography variant="h3" sx={{textAlign: "center"}}>No messages found.</Typography>
      }
    </Box>
  );
};

export default MessagesCards;
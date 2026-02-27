import './App.css'
import {Container, CssBaseline} from "@mui/material";
import ToolBar from "./components/UI/ToolBar/ToolBar.tsx";
import CustomModal from "./components/UI/CustomModal/CustomModal.tsx";
import {toggleModal} from "./features/messages/messageSlice.ts";
import {useAppDispatch} from "./app/hooks.ts";
import MessageForm from "./components/MessageForm/MessageForm.tsx";
import MessagesCards from "./components/MessagesCards/MessagesCards.tsx";

const App = () => {
  const dispatch = useAppDispatch();

  return (
    <>
      <CssBaseline />
      <ToolBar />
      <CustomModal toggleModal={() => dispatch(toggleModal())}>
        <MessageForm />
      </CustomModal>
      <Container sx={{mt: 7}}>
        <MessagesCards />
      </Container>
    </>
  )
};

export default App

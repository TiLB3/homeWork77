import './App.css'
import {CssBaseline} from "@mui/material";
import ToolBar from "./components/UI/ToolBar/ToolBar.tsx";
import CustomModal from "./components/UI/CustomModal/CustomModal.tsx";
import {toggleModal} from "./features/messages/messageSlice.ts";
import {useAppDispatch} from "./app/hooks.ts";
import MessageForm from "./components/MessageForm/MessageForm.tsx";

const App = () => {
  const dispatch = useAppDispatch();

  return (
    <>
      <CssBaseline />
      <ToolBar />
      <CustomModal toggleModal={() => dispatch(toggleModal())}>
        <MessageForm />
      </CustomModal>
    </>
  )
};

export default App

import {
  Box,
  Button,
  Grid,
  IconButton,
  styled,
  TextField,
  Typography
} from "@mui/material";
import type {MessageMutation} from "../../types";
import {useState} from "react";
import Spinner from "../UI/Spinner/Spinner.tsx";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {
  createMessage, fetchMessages,
  getCreateMessagesLoading, toggleModal
} from "../../features/messages/messageSlice.ts";
import {toast} from "react-toastify";
import FileInput from "../UI/FileInput/FileInput.tsx";
import CloseIcon from '@mui/icons-material/Close';

const CustomTextField = styled(TextField)({
  width: "100%",
});

const MessageForm = () => {
  const [form, setForm] = useState<MessageMutation>({
    author: '',
    message: '',
    image: null
  });
  const loading = useAppSelector(getCreateMessagesLoading);
  const dispatch = useAppDispatch();

  const submitFormHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message) {
      toast.error("You need to enter message");
      return;
    }

    await dispatch(createMessage(form));
    setForm({
      author: "",
      message: "",
      image: null,
    });

    await dispatch(fetchMessages());
    dispatch(toggleModal());
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setForm(prevState => ({...prevState, [name]: value}));
  };

  const fileInputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, files} = e.target;

    if (files) {
      setForm(prevState => ({
        ...prevState,
        [name]: files[0],
      }));
    }
  }

  return (
    <Box sx={{margin: '20px auto'}}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: "space-between",
          mb: 3
        }}
      >
        <Typography
          variant="h4"
          sx={{textAlign: 'center'}}
        >
          New message
        </Typography>
        <IconButton
          color="primary"
          aria-label="close modal"
          onClick={() => dispatch(toggleModal())}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <form
        autoComplete="off"
        onSubmit={submitFormHandler}
      >
        <Grid
          container
          direction="column"
          spacing={2}
        >
          <Grid>
            <CustomTextField
              id="author"
              label="Author"
              value={form.author}
              onChange={inputChangeHandler}
              name="author"
            />
          </Grid>

          <Grid>
            <CustomTextField
              multiline
              rows={3}
              id="message"
              label="Message"
              value={form.message}
              onChange={inputChangeHandler}
              name="message"
            />
          </Grid>

          <Grid>
            <FileInput
              label="Image"
              name="image"
              onChange={fileInputChangeHandler}
            />
          </Grid>

          <Grid>
            <Button
              disabled={loading}
              type="submit"
              color="primary"
              variant="contained"
            >Create</Button>
            <Spinner isLoading={loading} />
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default MessageForm;
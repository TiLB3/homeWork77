import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {axiosApi} from "../../axiosApi.ts";
import type {Message, MessageMutation} from "../../types";
import type {RootState} from "../../app/store.ts";

interface MessageSliceState {
  messages: Message[];
  fetchAllMessagesLoading: boolean;
  createMessageLoading: boolean;
  isOpen: boolean;
}

const initialState: MessageSliceState = {
  messages: [],
  fetchAllMessagesLoading: false,
  createMessageLoading: false,
  isOpen: false,
}

export const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    toggleModal: (state) => {
      state.isOpen = !state.isOpen;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMessages.pending, (state) => {
      state.fetchAllMessagesLoading = true;
    });
    builder.addCase(fetchMessages.fulfilled, (state, {payload: messages}) => {
      state.fetchAllMessagesLoading = false;
      state.messages = messages;
    });
    builder.addCase(fetchMessages.rejected, (state) => {
      state.fetchAllMessagesLoading = false;
    });


    builder.addCase(createMessage.pending, (state) => {
      state.createMessageLoading = true;
    });
    builder.addCase(createMessage.fulfilled, (state) => {
      state.createMessageLoading = false;
    });
    builder.addCase(createMessage.rejected, (state) => {
      state.createMessageLoading = false;
    });
  }
});

export const fetchMessages = createAsyncThunk<Message[], void>(
  'messages/fetchMessages',
  async () => {
    const response = await axiosApi.get<Message[]>('/messages');
    return response.data || [];
  }
);

export const createMessage = createAsyncThunk<void, MessageMutation>(
  'Messages/createMessage',
  async (MessageMutation) => {
    const formData = new FormData();
    const keys = Object.keys(MessageMutation) as (keyof MessageMutation)[];
    keys.forEach((key) => {
      const value = MessageMutation[key];

      if (value !== null  && value !== undefined) {
        formData.append(key, value);
      }
    })

    await axiosApi.post('/messages', formData);
  }
);

export const getALlMessages = (state: RootState) => state.message.messages;
export const getALlMessagesLoading = (state: RootState) => state.message.fetchAllMessagesLoading;
export const getCreateMessagesLoading = (state: RootState) => state.message.createMessageLoading;
export const getStateModal = (state: RootState) => state.message.isOpen;

export const {toggleModal} = messageSlice.actions;
export const messageReducer = messageSlice.reducer;
import express from "express";
import { Request, Response } from "express";
import fileDb from "../fileDb";
import {imagesUpload} from "../multer";
import {MessageMutation} from "../types";

const messagesRouter = express.Router();

messagesRouter.get('/', async (req: Request, res: Response) => {
  const messages = await fileDb.getMessages();
  return res.send(messages);
});

messagesRouter.get('/:id', async (req: Request, res: Response) => {
  const messages = await fileDb.getMessages();
  const id = req.params.id;

  const messageById = messages.find(mes => mes.id === id);

  if (messageById) {
    return res.send(messageById);
  } else {
    return res.status(404).send("Not Found Message");
  }
});

messagesRouter.post('/', imagesUpload.single("image"), async (req: Request, res: Response) => {
  if (!req.body.message) {
    return res.status(400).send({error: "Please enter a message"});
  }

  const newMessage: MessageMutation = {
    author: req.body.author ? req.body.author : "Anonymous",
    message: req.body.message,
    image: req.file ? "images/" + req.file.filename : null,
  };

  const savedMessage = await fileDb.addMessage(newMessage);
  return res.send(savedMessage);
});

export default messagesRouter;
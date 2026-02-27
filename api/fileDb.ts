import crypto from "crypto";
import {promises as fs} from 'fs';
import {Message, MessageMutation} from "./types";

const fileName = './db.json';

let data: Message[] = [];

const fileDb = {
  async init() {
    try {
      const fileContents = await fs.readFile(fileName);
      data = JSON.parse(fileContents.toString());
    } catch (e) {
      data = [];
    }
  },

  async getMessages() {
    return data;
  },
  async addMessage(item: MessageMutation) {
    const id = crypto.randomUUID();
    const newMessage = {id, ...item};
    data.push(newMessage);
    await this.save();
    return newMessage;
  },
  async save() {
    return fs.writeFile(fileName, JSON.stringify(data));
  }
};

export default fileDb;
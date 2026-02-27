import axios from "axios";
import {urlAPI} from "./constants.ts";

export const axiosApi = axios.create({
  baseURL: urlAPI,
})
import axios from "axios";
import { config } from "../core/config";

export class ApiService {
  async login(username, password) {
    //const response = await axios.post(`${config.API_BASE_URL}/login`, {
    //  username,
     // password
    //});
    return true; //response.data === true;
  }
}
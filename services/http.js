import axios from "axios";

// One shared Axios instance for every API call in the app.
export const http = axios.create({ baseURL: "/api", timeout: 10000 });

import axios from "axios";

const api = axios.create({
  baseURL: "https://contentmanagementsystem-1.onrender.com/api",
});

export default api;
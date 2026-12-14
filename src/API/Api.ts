import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const UserAPI = async () => {
  const UserData = await API.get("/user/me");
  return UserData;
};

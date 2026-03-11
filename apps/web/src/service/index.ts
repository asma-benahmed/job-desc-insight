import { showToast } from "@/lib/functions/show-toast";
import axios from "axios";
import moment from "moment-timezone";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL;

const service = axios.create({
  baseURL: BASE_URL,
});

service.interceptors.request.use((config) => {
  config.headers["time_zone"] = moment.tz.guess();
  return config;
});

// Add a response interceptor to handle success and errors
service.interceptors.response.use(
  (response) => {
    if (response.data?.message) {
      showToast(response.data.message, "success");
    }
    return response;
  },
  (error) => {
    const message =
      error.response?.data?.message || "An unexpected error occurred";
    showToast(message, "error");
    console.error("Axios error:", error);
    return Promise.reject(error);
  },
);

export default service;

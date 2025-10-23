import axios from "axios";

export const BASE_URLS = [
  {
    id: "dummy",
    source: "Dummy JSON",
    url: "https://dummyjson.com",
  },
  {
    id: "placeholder",
    source: "JSON Placeholder API",
    url: "https://jsonplaceholder.typicode.com",
  },
  {
    id: "setemi",
    source: "Setemi's API",
    url: "https://api.oluwasetemi.dev",
  },
];

// Returns a base URL based on user's localStorage selection
export function getBaseURL(): string {
  if (typeof window !== "undefined") {
    const storedId = localStorage.getItem("BASE_URL_ID") || BASE_URLS[0].id;
    const matched = BASE_URLS.find((entry) => entry.id === storedId);
    return matched?.url ?? BASE_URLS[0].url;
  }

  return BASE_URLS[2].url;
}

export const appAxios = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true,
});

appAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status !== 200) {
      console.error("API Error:", error.response.status, error.response.data);
    }
    return Promise.reject(error);
  }
);

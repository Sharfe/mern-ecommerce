import axios from "axios";

// One configured axios instance the whole app uses.
//
// LOCAL DEV:  REACT_APP_API_URL is unset, so baseURL = "/api". The "proxy" in
//             package.json forwards those calls to http://localhost:5000.
// PRODUCTION: set REACT_APP_API_URL to your deployed backend origin, e.g.
//             https://myshop-api.onrender.com — and we append "/api" to it.
//             (The proxy does NOT work in production; React is just static files.)
const baseURL = process.env.REACT_APP_API_URL
  ? `${process.env.REACT_APP_API_URL}/api`
  : "/api";

const api = axios.create({ baseURL });

// REQUEST INTERCEPTOR: runs before every request leaves the browser.
// If we have a saved token, attach it as "Authorization: Bearer <token>"
// so protected backend routes accept us. This means we set it ONCE here
// instead of on every single API call.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

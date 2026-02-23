import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:5000/api/auth" : "/api/auth");

export const signup = (data) =>
  axios.post(`${API}/sign-up/email`, data, { withCredentials: true });

export const login = (data) =>
  axios.post(`${API}/sign-in/email`, data, { withCredentials: true });

export const logout = () =>
  axios.post(`${API}/sign-out`, null, { withCredentials: true });

export const getSession = () =>
  axios.get(`${API}/get-session`, { withCredentials: true });

export const googleLogin = async () => {
  const { data } = await axios.post(
    `${API}/sign-in/social`,
    { provider: "google", callbackURL: `${window.location.origin}/dashboard` },
    { withCredentials: true }
  );

  if (!data?.url) {
    throw new Error("Google login did not return a redirect URL");
  }

  window.location.href = data.url;
};

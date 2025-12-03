import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { request } from "../api/axios";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  // LOGIN
  const login = async (email, password) => {
    try {
      const res = await request("/api/auth/login", { email, password }, "POST");
      const { role, name, token } = res.data;

      localStorage.setItem("token", token);
      setToken(token);
      setUser({ email, role, name });

      // Redirect based on role
      if (role === "user") navigate("/jobs-posting");
      else if (role === "hr") navigate("/add-job-posting");
      return res.data;

    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      throw new Error(err.response?.data?.message || "Login failed");
    }
  };

  // REGISTER
  const register = async (form) => {
    try {
      const res = await request("/api/auth/register", form, "POST");
      const { role, email, name, token } = res.data;

      localStorage.setItem("token", token);
      setToken(token);
      setUser({ email, role, name });
      console.log("Registered user:", token);
      // Navigate based on role
      if (role === "user") navigate("/jobs-posting");
      else if (role === "hr") navigate("/add-job-posting");

      return res.data;
    } catch (err) {
      console.error("Register failed:", err.response?.data || err.message);
      throw new Error(err.response?.data?.message || "Registration failed");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

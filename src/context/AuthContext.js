import { createContext, useState, useEffect } from "react";

import api from "../api/axios";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  // check login on page refresh

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get("/api/auth/me");

        setUser(response.data.user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // LOGIN

  const login = async (data) => {
    const response = await api.post("/api/auth/login", data);

    setUser(response.data.user);

    return response.data;
  };

  // REGISTER

  const register = async (data) => {
    const response = await api.post(
      "/api/auth/register",

      data,
    );

    return response.data;
  };

  // LOGOUT

  const logout = async () => {
    await api.post("/api/auth/logout");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,

        loading,

        login,

        register,

        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

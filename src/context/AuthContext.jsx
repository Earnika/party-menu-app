import { createContext, useState } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("party_menu_user")) || null
  );

  const [token, setToken] = useState(
    localStorage.getItem("party_menu_token") || null
  );

  const login = (userData, authToken) => {
    localStorage.setItem("party_menu_user", JSON.stringify(userData));
    localStorage.setItem("party_menu_token", authToken);

    setUser(userData);
    setToken(authToken);
  };

  const logout = () => {
    localStorage.removeItem("party_menu_user");
    localStorage.removeItem("party_menu_token");

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
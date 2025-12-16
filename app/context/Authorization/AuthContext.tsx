import { createContext, useMemo, useState } from "react";
import { AuthContextType, AuthProviderProps, User } from "./interfaces";

const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    setUser({ id: email, email });
  };

  const logout = () => {
    // follow the login flow
    setUser(null);
  };

  const signup = (email: string, password: string) => {
    // follow the sign up flow
  };

  const providerValue = useMemo<AuthContextType>(
    () => ({
      user,
      login,
      logout,
      signup,
    }),
    [user, login, logout, signup]
  );

  return (
    <AuthContext.Provider value={providerValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

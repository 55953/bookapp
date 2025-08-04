import { createContext, useEffect, useState } from "react";
import { account } from "../lib/appwrite";
import { ID } from "react-native-appwrite";

export const UserContext = createContext();
// export const UserContext = createContext({
//   user: null,
//   setUser: (user) => {},
//   isAuthenticated: false,
//   setIsAuthenticated: (isAuthenticated) => {},
//   token: null,
//   setToken: (token) => {},
// });

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  // const [error, setError] = useState("");
  // const [isAuthenticated, setIsAuthenticated] = useState(false);
  // const [token, setToken] = useState(null);

  async function login(email, password) {
    try {
      await account.createEmailPasswordSession(email, password);
      const response = await account.get();
      setUser(response);
    } catch (error) {
      throw Error(error.message);
    }
    // // Implement login logic here, e.g., API call to authenticate user
    // const response = await fetch("https://your-api.com/login", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify({ email, password }),
    // });

    // if (response.ok) {
    //   const data = await response.json();
    //   setUser(data.user);
    //   setIsAuthenticated(true);
    //   setToken(data.token);
    // } else {
    //   // Handle login error
    //   console.error("Login failed");
    // }
  }
  async function register(email, password) {

    try {

      await account.create(ID.unique(), email, password);
      await login(email, password);
      // // Implement registration logic here, e.g., API call to create a new user
      // const response = await fetch("https://your-api.com/register", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ email, password }),
      // });

      // if (response.ok) {
      //   const data = await response.json();
      //   setUser(data.user);
      //   setIsAuthenticated(true);
      //   setToken(data.token);
      // } else {
      //   // Handle registration error
      //   console.error("Registration failed");
      // }
    } catch (error) {
      throw Error(error.message);
    }
  }
  async function logout() {
      // Implement logout logic here, e.g., API call to invalidate token
      // setUser(null);
      // setIsAuthenticated(false);
      // setToken(null);
      try {
        await account.deleteSession("current");
        setUser(null);
      } catch (error) {
        throw Error(error.message);
      }
    }

    async function getInitialUserValue(){
      try {
        const response = await account.get();
        setUser(response);
      } catch (error) {
        setUser(null);
        // throw Error(error.message);
      } finally {
        setAuthChecked(true);
      }
    }
    useEffect(() => {
      getInitialUserValue();
    }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        authChecked
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
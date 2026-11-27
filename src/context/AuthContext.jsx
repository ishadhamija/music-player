import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContextData = createContext();
const AuthContext = ({ children }) => {
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || null,
  );

  const registerUser = (newUser) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const alreadyExist = users.find((user) => {
      return user.email === newUser.email;
    });

    if (alreadyExist)
      return {
        success: false,
        message: "User already exists",
      };

    const UpdateUser = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(UpdateUser));

    return {
      success: true,
      message: "User created successfuly",
    };
  };

  const loginUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((user) => {
      return user.email === email && user.password === password;
    });

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setLoggedInUser(user);
      return {
        success: true,
        message: "Login successful",
      };
    } else {
      return {
        success: false,
        message:
          "Incorrect email or password. If you don't have an account, please register first.",
      };
    }
  };
  const logoutUser = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
  };

  

  return (
    <AuthContextData.Provider
      value={{ registerUser, loginUser, loggedInUser, logoutUser }}
    >
      {children}
    </AuthContextData.Provider>
  );
};

export default AuthContext;

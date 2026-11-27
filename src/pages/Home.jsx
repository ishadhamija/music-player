import { useContext } from "react";
import { AuthContextData } from "../context/AuthContext";

const Home = () => {


  const data = useContext(AuthContextData)
  console.log(data)
  return (
    <div>
      <h1>Home Page Working!</h1>
    </div>
  );
};

export default Home;
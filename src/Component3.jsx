import { useContext } from "react";
import UserContext from "./UserContext";

function Component3() {
  const user = useContext(UserContext);

  return (
    <>
      <h2>Component 3</h2>
      <h3>Hello {user}</h3>
    </>
  );
}

export default Component3;
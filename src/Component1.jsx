import Component2 from "./Component2";
import UserContext from "./UserContext";
import { useState } from "react";
function Compounent1(){
    const [user]=useState("linus");
    return(
<>
<UserContext.Provider value={user}/>
<h1>hello{user}</h1>

<Component2/>
<UserContext/>
</>
    );
};
export default Compounent1
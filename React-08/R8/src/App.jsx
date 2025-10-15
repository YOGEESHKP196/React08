import { createContext } from "react";
import React, { useState } from "react";
import ShowUser from "./ShowUser";

export const projectContext = createContext(null);
function App(){
  const [user, setUser] = useState([]);
  const [currentuser, setCurrentuser] = useState("");
  const handleClick = () => {
    setUser([...user, currentuser]);
    setCurrentuser("");
  }
  return(
    <>
    <projectContext.Provider value = {{user, setUser}}>
      <div>
        <input type="text" value={currentuser} onChange={(e)=>setCurrentuser(e.target.value)}/>
        <button onClick={handleClick}>Add</button>
      </div>
    <ShowUser/>
    </projectContext.Provider>
    </>
  );
}
export default App;
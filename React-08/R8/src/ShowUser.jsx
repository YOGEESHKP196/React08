import { useContext } from "react";
import { projectContext } from "./App";
import Example1 from "./Example1";

function ShowUser() {
    const {user} = useContext(projectContext);
    return(
        <>
        {
            user.map((element, index)=>(
                <h3 key={index}>{element}</h3>
            ))
        }
        <Example1/>
        </>
    );
}
export default ShowUser;
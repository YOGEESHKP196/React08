import { useContext } from "react";
import { projectContext } from "./App";

function Example1(){
    const {user} = useContext(projectContext);
    return <>{
        user.map((element,index)=>(
            <p>{element}</p>
        ))
    }</>
}
export default Example1;
import { createContext } from "react";

export const BioContext=createContext();
let name="Samadhan Gore";
let age=24;

export const BioProvider=()=>{
    return(
        <BioContext.Provider value={{name,age}}></BioContext.Provider>
    )
}
import { createContext } from "react";
import { useState } from "react";

export const UserContext = createContext()

export default function UserContextProvider(props) {
    const [isLogin, setLogin] = useState(localStorage.getItem('userToken'))

    return(
        <UserContext.Provider value={{isLogin , setLogin}}>
            {props.children}
        </UserContext.Provider>
    )

}
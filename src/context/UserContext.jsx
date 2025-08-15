import { createContext, useState } from "react";

export const UserContext = createContext()


export default function UserProvider({ children }) {

    const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")))

    console.log(user)

    const LoginUser = (data)=>{
        localStorage.setItem("user",JSON.stringify(data))
        setUser(data)
    }

    const LogoutUser = ()=>{
        localStorage.removeItem("user")
        setUser(null)
    }

    return (
        <div>
            <UserContext.Provider value={{user,LoginUser,LogoutUser}}>
                {children}
            </UserContext.Provider>
        </div>
    )
}

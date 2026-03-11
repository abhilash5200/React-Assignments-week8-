import { useState } from "react"
import { UserContext } from "./UserContext"

function UserContextProvider({ children }) {

    // state
    const [user, setUser] = useState({
        name: "Abhilash",
        age: 22,
        email: "abhilash@gmail.com"
    })

    // function to update single property
    const updateUser = (key, value) => {
        setUser({
            ...user,
            [key]: value
        })
    }

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider
import { createContext, useContext, useState, useEffect } from "react"
import { users as mockUsers } from "../services/mockApi"

const ChatContext = createContext()

const ChatProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
  const storedUsers = localStorage.getItem("users")
 return storedUsers ? JSON.parse(storedUsers) : mockUsers
})
  const [selectedUserId, setSelectedUserId] = useState(null)
  const [loggedUser, setLoggedUser] = useState(JSON.parse(localStorage.getItem("user")) || null)

   useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users))
  }, [users])

  const handleUser = (user) => {
    setLoggedUser(user)
    localStorage.setItem("user", JSON.stringify(user))
  }

  const handleSelectedUserId = (id) => {
    setSelectedUserId(id)
  }

const login = (userData) => {
  const foundUser = users.find(user => user.email === userData.email)

  if (!foundUser) return false
  if (foundUser.password !== userData.password) return false

  return foundUser
}
  
const logout = () => {
  setLoggedUser(null)
  localStorage.removeItem("user")
}
  const handleMessages = (newMessage) => {
    setUsers((prevValue) => prevValue.map((user) =>
      user.id === selectedUserId
        ? {
          ...user,
          messages: [...user.messages, newMessage]
        }
        : user
    ))
  }

  const selectedUser = users.find(user => user.id === selectedUserId)

const register = (newUserData) => {
  // ¿Email ya registrado?
  const exists = users.some(u => u.email === newUserData.email)
  if (exists) return false

  const newUser = {
    id: Date.now(),
    name: newUserData.name,
    email: newUserData.email,
    password: newUserData.password
  }

  setUsers(prev => [...prev, newUser])
  handleUser(newUser) 

  return true
}


  return (
    <ChatContext.Provider value={{ users, handleSelectedUserId, login, logout, handleUser, loggedUser, handleMessages, selectedUser,register }}>
      {children}
    </ChatContext.Provider>
  )
}

export { ChatContext, ChatProvider }
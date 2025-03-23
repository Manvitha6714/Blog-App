
import { createContext, useEffect, useState } from 'react'
export const userAuthorContextObj = createContext();

function UserAuthorContext({ children }) {

  let [currentUser, setCurrentUser] = useState({
    firstName: '',
    lastName: "",
    email: "",
    profileImageUrl: '',
    role: ''
  })
   
   useEffect(()=>{
    const UserInStorage=localStorage.getItem('currentUser');
    if(UserInStorage)
    {
      // to convert json to javascript
      setCurrentUser(JSON.parse(UserInStorage))
    }
   },[])

  return (
    <userAuthorContextObj.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </userAuthorContextObj.Provider>
  )
}

export default UserAuthorContext
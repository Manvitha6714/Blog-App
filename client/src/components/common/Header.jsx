import React, { useContext } from 'react'
import {Link, useNavigate} from 'react-router-dom';
import download from "../../assets/download.png";
import { useClerk,useUser } from '@clerk/clerk-react';
import { userAuthorContextObj } from '../../contexts/userAuthorContexts';


function Header() {
  const {isSignedIn,user,isLoaded}=useUser()
  const {signOut}=useClerk()
  const {currentUser, setCurrentUser}=useContext(userAuthorContextObj)
  const navigate=useNavigate()

  // fuction to signout
  async function handleSignout()
  {
    await signOut();
    setCurrentUser(null);
    navigate('/')
  }
  return (
    <div>
      <nav className='header d-flex justify-content-between'>
        <div className='d-flex justify-content-around'>
          <Link href="/">
           <img src={download} alt=""  width="80px" className='ms-6' />
          </Link>
        </div>
        <ul className='d-flex justify-content-around list-unstyled align-items-center header-links'>
        {
          // if not signedin u need to display all the components below else display singout btn
          !isSignedIn ?   
          <>
              <li>
                <Link to="">Home</Link>
              </li>
              <li>
                <Link to="signin">Signin</Link>
              </li>
              <li>
                <Link to="signup">Signup</Link>
               </li>
          </>:
          <div>
            <div>
              <img src={user.imageUrl} width='40px' className='rounded-circle' alt="" />
              <p className='role' style={{position:"absolute",top:"0px",right:"-20px"}}></p>
            </div>
            <p className='mb-0 user-name'>{user.firstName}</p>
            <button className="btn btn-danger signout-btn" onClick={handleSignout}>Signout</button>
          </div>
        }
      </ul>
      </nav>
    </div>
  )
}

export default Header
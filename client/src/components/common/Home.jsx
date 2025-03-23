import { useContext, useEffect, useState } from 'react';
import { userAuthorContextObj } from '../../contexts/userAuthorContexts';
import { useUser } from '@clerk/clerk-react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
// useuser gives the details of the user

function Home() {
  
  const {currentUser,setCurrentUser} = useContext(userAuthorContextObj)

  const{isSignedIn,user,isLoaded}=useUser()
  //  to display error message for invalid role
  const [error,setError]=useState("");
  const navigate=useNavigate();
  console.log("isSignedIn:",isSignedIn)
  console.log("User:",user)
  console.log("isLoaded:",isLoaded)

  // function to select a role
  async function onSelectRole(e)
  {
    // clear error property
    setError('')
    const selectRole=e.target.value;
    currentUser.role=selectRole;
    let res=null;
     // make http post req using axios
     try{ 
     if(selectRole==='author')
     {
      res=await axios.post('http://localhost:3000/author-api/author',currentUser)
      let {message,payload}=res.data;
      if(message==='author')
      {
        setCurrentUser({...currentUser,...payload})
        // save user to localstorage so that info won't go even the page is refreshed
        localStorage.setItem("currentUser",JSON.stringify(payload))
      }
      else
      {
        setError(message);
      }
     }
     if(selectRole==="user")
     {
      res = await axios.post('http://localhost:3000/user-api/user',currentUser)
      let{message,payload}=res.data
      if(message==='user')
      {
        setCurrentUser({...currentUser,...payload})
        // save data to local localStorage
        localStorage.setItem("currentUser",JSON.stringify(payload))
      }
      else
      {
        setError(message);
      }
     }
    }catch(err)
    {
      setError(err.message);
    }

  }

 
 
  console.log("currentUser",currentUser)
  useEffect(()=>{
    if(isSignedIn===true)
    {
    setCurrentUser({
      ...currentUser,
      firstName:user?.firstName,
      lastName:user?.lastName,
      email:user?.emailAddresses[0].emailAddress,
      profileImageUrl:user?.imageUrl
    })
  }
  },[isLoaded])

  useEffect(()=> {
    if(currentUser?.role === "user" && error.length ===0)
    {
      navigate(`/user-profile/${currentUser.email}`);
    }
    if(currentUser?.role === 'author' && error.length ===0)
    {
      console.log('first')
      navigate(`/author-profile/${currentUser.email}`);author
    }
  },[currentUser?.role]);
  return (
    <div className='container'>
      {
        isSignedIn===false && <div>
          <p className="lead">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero, harum odio nemo amet vitae accusantium! Vitae, sint quis, dolorem modi ipsam aliquid, ratione error labore odio enim incidunt rerum praesentium.</p>
          <p className="lead">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam cumque itaque minima alias necessitatibus labore, ipsum maiores numquam ex placeat dolores magnam aspernatur asperiores adipisci harum illum nemo voluptate repudiandae.</p>
          <p className="lead">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem aperiam architecto dolor rem saepe tempora rerum possimus exercitationem praesentium necessitatibus. Voluptas deserunt tempora blanditiis ut inventore minima vel illum asperiores. </p>
        </div>
      }

      {
        isSignedIn===true &&
        <div>
          {/* for name and  pic */}
          <div className='d-flex justify-content-evenly align-items-center bg-info py-3'>
            <img src={user.imageUrl} width="100px" className='rounded-circle' alt="" />
            <p className='display-6'>{user.firstName}</p>
          </div>
          {/* displaying error message b/w role and font */}
          <p className="lead">Select role</p>
          {error.length!==0 &&(
            <p className="text-danger fs-5"
            style={{ fontFamily: "Atkinson Hyperlegible Mono"}}>
              {error}
            </p>
          )}
          {/* for form to select role */}
         
          <div className='d-flex role-radio justify-content-center py-3'>
            <div className='form-check me-4'>
               <input type="radio" name="role" id="author" value="author" onChange={onSelectRole} className="form-check-input" />
               <label htmlFor="author" className="form-check-label">Author</label>
            </div>
            <div className='form-check' >
              <input type="radio" name="role" id="user" value="user" onChange={onSelectRole} className="form-check-input" />
              <label htmlFor="user" className="form-check-label">User</label>
            </div>
          </div>
        </div>
      }
    </div>
  )
}

export default Home
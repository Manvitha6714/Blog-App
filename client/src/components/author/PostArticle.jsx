import React from 'react'
import {useForm} from 'react-hook-form';
import axios from 'axios';
import { userAuthorContextObj } from '../../contexts/userAuthorContexts';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

function PostArticle() {
  const{register,handleSubmit,formState:{errors}}=useForm()
  const {currentUser}=useContext(userAuthorContextObj)
  const navigate=useNavigate()

  async function postArticle(articleObj)
  {
    
    // create article obj as per articleModel.js
    const authorData={
      nameOfAuthor:currentUser.firstName,
      email:currentUser.email,
      profileImageUrl:currentUser.profileImageUrl
    }
    articleObj.authorData=authorData;
    // article id timestamp
    articleObj.articleId=Date.now();
    // add date fo creation & date of modification
      let currentDate=new Date();
      articleObj.dateOfCreation=currentDate.getDate()+"-"+currentDate.getMonth()+"-"+currentDate.getFullYear()+" "+currentDate.toLocaleTimeString("en-us",{hour12:true})
      articleObj.dateOfModification=currentDate.getDate()+"-"+currentDate.getMonth()+"-"+currentDate.getFullYear()+" "+currentDate.toLocaleTimeString("en-us",{hour12:true})
      // add comments  array
      articleObj.comments=[];
      // add article active status
      articleObj.isArticleActive=true;

      console.log(articleObj)
    // to make http post req to create an article to backend 
    let res= await axios.post('http://localhost:3000/author-api/article',articleObj)
    if(res.status===201)
    {
      // navigate to article component
      navigate(`/author-profile/${currentUser.email}/articles`)
    }
    else
    {
      // error
    }
  }

  return (
    <div className='container row justify-content-center'>
      <div>
        <h2 className='p-3' style={{color:"goldenrod"}}>Write an Article</h2>
      </div>
      <div>
        {/* form */}
        <form onSubmit={handleSubmit(postArticle)}>
          {/* title */}
          <div>
            <label htmlFor="title" className='form-label'>Title</label>
            <input type="text" id="title" {...register("title")} className="form-control" />
             {/* title validation error  message */}
          </div>
         
          {/* categories */}
          <div>
            <label htmlFor="category" className="form-label">select a category</label>
            <select {...register("category")} id="category" className="form-select" defaultValue="">
              <option value="" disabled>--categories--</option>
              <option value="programming">Programming</option>
              <option value="AT&ML">AI&ML</option>
              <option value="database">Database</option>
            </select>
            {/* validation err msg */}
          </div>
          {/* content */}
          <div>
            <label htmlFor="content" className="form-label">Content</label>
            <textarea {...register("content")} id="content" className="form-control" rows="10"></textarea>
          </div>
          {/* end */}
          <div>
            <button type='submit' className="add-article-btn">post</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostArticle
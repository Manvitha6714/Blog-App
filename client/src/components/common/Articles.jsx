import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'

function articles() {
  const [articles,setArticles]=useState([])
  const [error,setError]=useState('')
  const navigate=useNavigate()
  const {getToken}=useAuth();



  // get all the articles
  async function getArticles()
  {
    // write code a/c to authorApi.js
    // get jwt getToken
    const token=await getToken()
    // make authenticated req
    let res=await axios.get('http://localhost:3000/author-api/articles',{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })

    if(res.data.message==='articles')
    {
      setArticles(res.data.payload)
    }
    else
    {
      setError(res.data.message)
    }

  }

  // go to specific articleId
  function gotoArticleById(articleObj)
  {
    navigate(`../${articleObj.articleByID}`,{state:articleObj})
  }


  useEffect(()=>{
    getArticles()
  },[])
  
  // console.log(articles)
  return (
    <div className='container'>
      <div>
        {error.length!==0 && <p className='display-4 text-center mt-5 text-danger'>{error}</p>}
        <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3'>
          {
            // to display columns
            articles.map((articleObj)=>
            <div classN
            ame='col' key={articleObj.articleId}>
              <div className="card h-100">
                <div className="card-body">
                  <div className="author-details text-end">
                    <img src={articleObj. authorData.profileImageUrl} width='40px' className='rounded-circle'  alt="" />
                    <p>
                      <small className='text-secondary'>
                        {articleObj.authorData.nameOfAuthor}
                      </small>
                    </p>
                  </div>
                  <h5 className='card-title'>{articleObj.title}</h5>
                  <p className='card-text'>
                    {articleObj.content.substring(0,80)+"...."}
                  </p>
                  <button className='custom-btn btn-4 ' onClick={()=>gotoArticleById(articleObj)}>Read more</button>
                </div>
                <div className="card-footer">
                  {/* display time in footer */}
                  <small className="text-body-secondary">
                    Last Updated on {articleObj.dateOfModification}
                  </small>
                </div>
              </div>
            </div>
          )
          }
        </div>
      </div>
    </div>
  )
}

export default articles